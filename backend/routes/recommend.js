// Simple rule-based recommendations
const router = require('express').Router(); const db = require('../db'); const auth = require('../middleware/auth');
const BASE = "SELECT e.*, a.name AS author, c.name AS category, (SELECT ROUND(AVG(rating),1) FROM reviews r WHERE r.ebook_id=e.ebook_id AND r.approved) AS avg_rating FROM ebooks e LEFT JOIN authors a USING (author_id) LEFT JOIN categories c USING (category_id) WHERE e.status='published'";
router.get('/recent', async (q, res) => res.json((await db.query(BASE + ' ORDER BY e.created_at DESC, e.ebook_id DESC LIMIT 6'))[0]));
router.get('/similar/:id', async (req, res) => res.json((await db.query(BASE + ' AND e.ebook_id<>? AND (e.category_id=(SELECT category_id FROM ebooks WHERE ebook_id=?) OR e.author_id=(SELECT author_id FROM ebooks WHERE ebook_id=?)) LIMIT 4', [req.params.id, req.params.id, req.params.id]))[0]));
router.get('/for-me', auth(), async (req, res) => {  // books in categories the user already bought, not yet owned
  const [r] = await db.query(BASE + ' AND e.category_id IN (SELECT e2.category_id FROM order_items i JOIN orders o USING (order_id) JOIN ebooks e2 ON e2.ebook_id=i.ebook_id WHERE o.customer_id=?) AND e.ebook_id NOT IN (SELECT i.ebook_id FROM order_items i JOIN orders o USING (order_id) WHERE o.customer_id=?) LIMIT 6', [req.user.id, req.user.id]);
  res.json(r);
});
module.exports = router;
