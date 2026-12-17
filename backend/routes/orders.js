const router = require('express').Router(); const db = require('../db'); const auth = require('../middleware/auth');
// Simulated payment (academic project - no real gateway)
router.post('/', auth(), async (req, res) => {
  const { ebook_id, method } = req.body;
  const [b] = await db.query("SELECT price FROM ebooks WHERE ebook_id=? AND status='published'", [ebook_id]);
  if (!b.length || !method) return res.status(400).json({ error: 'Invalid book or payment method' });
  const [o] = await db.query("INSERT INTO orders (customer_id, total_amount, status) VALUES (?,?, 'completed')", [req.user.id, b[0].price]);
  await db.query('INSERT INTO order_items (order_id, ebook_id, price) VALUES (?,?,?)', [o.insertId, ebook_id, b[0].price]);
  await db.query('INSERT INTO payments (order_id, method, amount) VALUES (?,?,?)', [o.insertId, method, b[0].price]);
  res.json({ message: 'Payment successful (simulated)', order_id: o.insertId });
});
const LIST = `SELECT o.order_id, o.status, o.order_date, o.total_amount AS price, CONCAT(c.cust_first_name,' ',IFNULL(c.cust_last_name,'')) AS name,
 d.email_id AS email, d.phone_number AS phone, e.title AS book_name, a.name AS author, p.method AS payment_type
 FROM orders o JOIN customers c USING (customer_id) LEFT JOIN customer_details d USING (customer_id)
 JOIN order_items i USING (order_id) JOIN ebooks e USING (ebook_id) LEFT JOIN authors a USING (author_id) LEFT JOIN payments p USING (order_id)`;
router.get('/', auth('admin'), async (q, res) => res.json((await db.query(LIST + ' ORDER BY o.order_date DESC'))[0]));
router.get('/my', auth(), async (req, res) => res.json((await db.query(LIST + ' WHERE o.customer_id=? ORDER BY o.order_date DESC', [req.user.id]))[0]));
router.get('/stats', auth('admin'), async (q, res) => {
  const [[s]] = await db.query("SELECT (SELECT COUNT(*) FROM ebooks) books, (SELECT COUNT(*) FROM customers) users, (SELECT COUNT(*) FROM orders) orders, (SELECT IFNULL(SUM(total_amount),0) FROM orders WHERE status='completed') revenue");
  res.json(s);
});
router.put('/:id/status', auth('admin'), async (req, res) => {
  const { status } = req.body;
  if (!['pending', 'completed', 'cancelled'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
  await db.query('UPDATE orders SET status=? WHERE order_id=?', [status, req.params.id]);
  await db.query('INSERT INTO notifications (customer_id, message) SELECT customer_id, ? FROM orders WHERE order_id=?', [`Order #${req.params.id} is now ${status}`, req.params.id]);
  res.json({ message: 'Status updated' });
});
module.exports = router;
