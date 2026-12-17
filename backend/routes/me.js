// Customer features: library, reading, bookmarks, notifications, profile
const router = require('express').Router(); const path = require('path'); const db = require('../db'); const auth = require('../middleware/auth');
async function canRead(user, id) {  // admin, free book, or purchased (completed order)
  if (user.role === 'admin') return true;
  const [r] = await db.query("SELECT 1 FROM ebooks e WHERE e.ebook_id=? AND (e.price=0 OR EXISTS (SELECT 1 FROM order_items i JOIN orders o USING (order_id) WHERE i.ebook_id=e.ebook_id AND o.customer_id=? AND o.status='completed'))", [id, user.id]);
  return r.length > 0;
}
router.get('/library', auth(), async (req, res) => res.json((await db.query(
  `SELECT DISTINCT e.ebook_id, e.title, e.cover_image, e.pdf_file IS NOT NULL AS has_pdf, a.name AS author, IFNULL(p.last_page,1) AS last_page FROM order_items i JOIN orders o USING (order_id) JOIN ebooks e USING (ebook_id)
   LEFT JOIN authors a USING (author_id) LEFT JOIN reading_progress p ON p.ebook_id=e.ebook_id AND p.customer_id=o.customer_id WHERE o.customer_id=? AND o.status='completed'`, [req.user.id]))[0]));
router.get('/read/:id', auth(), async (req, res) => {
  if (!(await canRead(req.user, req.params.id))) return res.status(403).json({ error: 'Buy this book to read it' });
  const [[b]] = await db.query('SELECT ebook_id, title, pdf_file IS NOT NULL AS has_pdf FROM ebooks WHERE ebook_id=?', [req.params.id]);
  const [p] = await db.query('SELECT last_page FROM reading_progress WHERE customer_id=? AND ebook_id=?', [req.user.id, req.params.id]);
  const [bm] = await db.query('SELECT * FROM bookmarks WHERE customer_id=? AND ebook_id=? ORDER BY page_no', [req.user.id, req.params.id]);
  res.json({ ...b, last_page: p[0]?.last_page || 1, bookmarks: bm });
});
router.get('/file/:id', auth(), async (req, res) => {
  if (!(await canRead(req.user, req.params.id))) return res.status(403).json({ error: 'Access Denied' });
  const [[b]] = await db.query('SELECT pdf_file FROM ebooks WHERE ebook_id=?', [req.params.id]);
  if (!b?.pdf_file) return res.status(404).json({ error: 'No PDF uploaded for this book' });
  res.sendFile(path.join(__dirname, '..', 'uploads', b.pdf_file));
});
router.put('/progress', auth(), async (req, res) => {
  await db.query('INSERT INTO reading_progress (customer_id, ebook_id, last_page) VALUES (?,?,?) ON DUPLICATE KEY UPDATE last_page=VALUES(last_page)', [req.user.id, req.body.ebook_id, req.body.last_page]); res.json({ message: 'Saved' });
});
router.post('/bookmarks', auth(), async (req, res) => { await db.query('INSERT INTO bookmarks (customer_id, ebook_id, page_no) VALUES (?,?,?)', [req.user.id, req.body.ebook_id, req.body.page_no]); res.json({ message: 'Bookmarked' }); });
router.delete('/bookmarks/:id', auth(), async (req, res) => { await db.query('DELETE FROM bookmarks WHERE bookmark_id=? AND customer_id=?', [req.params.id, req.user.id]); res.json({ message: 'Removed' }); });
router.get('/notifications', auth(), async (req, res) => res.json((await db.query('SELECT * FROM notifications WHERE customer_id=? ORDER BY created_at DESC LIMIT 20', [req.user.id]))[0]));
router.put('/notifications/read', auth(), async (req, res) => { await db.query('UPDATE notifications SET is_read=TRUE WHERE customer_id=?', [req.user.id]); res.json({ message: 'ok' }); });
router.get('/profile', auth(), async (req, res) => res.json((await db.query('SELECT c.cust_first_name, c.cust_last_name, c.role, d.* FROM customers c LEFT JOIN customer_details d USING (customer_id) WHERE customer_id=?', [req.user.id]))[0][0]));
router.put('/profile', auth(), async (req, res) => {
  const { first_name, last_name, phone, city } = req.body; if (!first_name) return res.status(400).json({ error: 'Name is required' });
  await db.query('UPDATE customers SET cust_first_name=?, cust_last_name=? WHERE customer_id=?', [first_name, last_name, req.user.id]);
  await db.query('UPDATE customer_details SET phone_number=?, city=? WHERE customer_id=?', [phone, city, req.user.id]); res.json({ message: 'Profile updated' });
});
module.exports = router;
