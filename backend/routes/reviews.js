const router = require('express').Router(); const db = require('../db'); const auth = require('../middleware/auth');
router.get('/', auth('admin'), async (q, res) => res.json((await db.query(
  'SELECT r.*, e.title, c.cust_first_name AS reviewer FROM reviews r JOIN ebooks e USING (ebook_id) JOIN customers c USING (customer_id) ORDER BY r.created_at DESC'))[0]));
router.get('/book/:id', async (req, res) => res.json((await db.query(
  'SELECT r.review_id, r.rating, r.comment, r.created_at, c.cust_first_name AS reviewer FROM reviews r JOIN customers c USING (customer_id) WHERE r.ebook_id=? AND r.approved ORDER BY r.created_at DESC', [req.params.id]))[0]));
router.post('/', auth(), async (req, res) => {
  const { ebook_id, rating, comment } = req.body;
  if (!(rating >= 1 && rating <= 5)) return res.status(400).json({ error: 'Rating must be 1 to 5' });
  await db.query('INSERT INTO reviews (ebook_id, customer_id, rating, comment) VALUES (?,?,?,?)', [ebook_id, req.user.id, rating, comment || '']);
  res.json({ message: 'Review submitted' });
});
router.put('/:id/approve', auth('admin'), async (req, res) => { await db.query('UPDATE reviews SET approved = NOT approved WHERE review_id=?', [req.params.id]); res.json({ message: 'Updated' }); });
router.delete('/:id', auth('admin'), async (req, res) => { await db.query('DELETE FROM reviews WHERE review_id=?', [req.params.id]); res.json({ message: 'Review deleted' }); });
module.exports = router;
