const router = require('express').Router(); const multer = require('multer'); const path = require('path'); const db = require('../db'); const auth = require('../middleware/auth');
const upload = multer({ storage: multer.diskStorage({ destination: 'uploads/', filename: (q, f, cb) => cb(null, Date.now() + path.extname(f.originalname)) }) });
const files = upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]);
const SELECT = 'SELECT e.*, a.name AS author, c.name AS category, (SELECT ROUND(AVG(rating),1) FROM reviews r WHERE r.ebook_id=e.ebook_id AND r.approved) AS avg_rating FROM ebooks e LEFT JOIN authors a USING (author_id) LEFT JOIN categories c USING (category_id)';

router.get('/categories', async (q, res) => res.json((await db.query('SELECT * FROM categories'))[0]));
router.get('/', async (req, res) => {  // search by title/author, filter by category
  const { q = '', category } = req.query; let sql = SELECT + ' WHERE (e.title LIKE ? OR a.name LIKE ?)'; const p = [`%${q}%`, `%${q}%`];
  if (category) { sql += ' AND e.category_id=?'; p.push(category); }
  res.json((await db.query(sql + ' ORDER BY e.created_at DESC', p))[0]);
});
router.get('/:id', async (req, res) => {
  const [r] = await db.query(SELECT + ' WHERE e.ebook_id=?', [req.params.id]);
  r.length ? res.json(r[0]) : res.status(404).json({ error: 'Book not found' });
});
async function authorId(name) {  // find existing author or create a new one
  const [a] = await db.query('SELECT author_id FROM authors WHERE name=?', [name]);
  return a.length ? a[0].author_id : (await db.query('INSERT INTO authors (name) VALUES (?)', [name]))[0].insertId;
}
router.post('/', auth('admin'), files, async (req, res) => {
  const { title, author, price, category_id, status, description } = req.body;
  if (!title || !author || !price || !category_id) return res.status(400).json({ error: 'Name, author, price and category are required' });
  const f = req.files || {};
  await db.query('INSERT INTO ebooks (title, author_id, category_id, price, description, status, cover_image, pdf_file) VALUES (?,?,?,?,?,?,?,?)',
    [title, await authorId(author), category_id, price, description || '', status || 'published', f.cover?.[0].filename, f.pdf?.[0].filename]);
  await db.query("INSERT INTO notifications (customer_id, message) SELECT customer_id, ? FROM customers WHERE role='customer'", [`New book added: ${title}`]);
  res.json({ message: 'Book added' });
});
router.put('/:id', auth('admin'), files, async (req, res) => {
  const { title, author, price, category_id, status, description } = req.body; const f = req.files || {};
  await db.query('UPDATE ebooks SET title=?, author_id=?, category_id=?, price=?, description=?, status=?, cover_image=COALESCE(?,cover_image), pdf_file=COALESCE(?,pdf_file) WHERE ebook_id=?',
    [title, await authorId(author), category_id, price, description, status, f.cover?.[0].filename, f.pdf?.[0].filename, req.params.id]);
  res.json({ message: 'Book updated' });
});
router.delete('/:id', auth('admin'), async (req, res) => {
  try { await db.query('DELETE FROM ebooks WHERE ebook_id=?', [req.params.id]); res.json({ message: 'Book deleted' }); }
  catch { res.status(409).json({ error: 'Book has orders; set status to archived instead' }); }
});
module.exports = router;
