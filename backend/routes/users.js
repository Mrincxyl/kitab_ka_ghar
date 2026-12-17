const router = require('express').Router(); const db = require('../db'); const auth = require('../middleware/auth');
router.get('/', auth('admin'), async (q, res) => res.json((await db.query('SELECT c.customer_id, c.cust_first_name AS name, c.role, c.created_at, d.email_id AS email FROM customers c LEFT JOIN customer_details d USING (customer_id)'))[0]));
router.put('/:id/role', auth('admin'), async (req, res) => {
  if (!['admin', 'author', 'customer'].includes(req.body.role)) return res.status(400).json({ error: 'Invalid role' });
  if (+req.params.id === req.user.id) return res.status(400).json({ error: 'You cannot change your own role' });
  await db.query('UPDATE customers SET role=? WHERE customer_id=?', [req.body.role, req.params.id]); res.json({ message: 'Role updated' });
});
router.delete('/:id', auth('admin'), async (req, res) => {
  if (+req.params.id === req.user.id) return res.status(400).json({ error: 'You cannot delete yourself' });
  try { await db.query('DELETE FROM customers WHERE customer_id=?', [req.params.id]); res.json({ message: 'User deleted' }); } catch { res.status(409).json({ error: 'User has orders and cannot be deleted' }); }
});
module.exports = router;
