const router = require('express').Router(); const bcrypt = require('bcrypt'); const jwt = require('jsonwebtoken'); const db = require('../db');
router.post('/register', async (req, res) => {
  const { first_name, username, password, email } = req.body;
  if (!first_name || !username || !email || !password || password.length < 6) return res.status(400).json({ error: 'All fields required; password min 6 characters' });
  const [ex] = await db.query('SELECT 1 FROM login WHERE username=?', [username]);
  if (ex.length) return res.status(409).json({ error: 'Username already taken' });
  const [r] = await db.query('INSERT INTO customers (cust_first_name) VALUES (?)', [first_name]);
  await db.query('INSERT INTO login VALUES (?,?,?)', [r.insertId, username, await bcrypt.hash(password, 10)]);
  await db.query('INSERT INTO customer_details (customer_id, email_id) VALUES (?,?)', [r.insertId, email]);
  res.json({ message: 'Registered successfully' });
});
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Fields cannot be empty' });
  const [rows] = await db.query('SELECT l.*, c.role, c.cust_first_name FROM login l JOIN customers c USING (customer_id) WHERE username=?', [username]);
  if (!rows.length || !(await bcrypt.compare(password, rows[0].password))) return res.status(401).json({ error: 'Invalid credentials' });
  const u = rows[0];
  const token = jwt.sign({ id: u.customer_id, role: u.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: u.customer_id, name: u.cust_first_name, role: u.role } });
});
module.exports = router;
