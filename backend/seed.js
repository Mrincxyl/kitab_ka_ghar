// Creates demo users: admin/admin123 and customer/customer123
const bcrypt = require('bcrypt'); const db = require('./db');
async function addUser(first, role, username, pass, email) {
  const [r] = await db.query('INSERT INTO customers (cust_first_name, role) VALUES (?,?)', [first, role]);
  await db.query('INSERT INTO login VALUES (?,?,?)', [r.insertId, username, await bcrypt.hash(pass, 10)]);
  await db.query('INSERT INTO customer_details (customer_id, email_id, phone_number, city) VALUES (?,?,?,?)', [r.insertId, email, '9876543210', 'Kolkata']);
  return r.insertId;
}
(async () => {
  await addUser('Admin', 'admin', 'admin', 'admin123', 'admin@kitabghar.com');
  const c = await addUser('Jatender', 'customer', 'customer', 'customer123', 'jatender@example.com');
  const [o] = await db.query("INSERT INTO orders (customer_id, total_amount, status) VALUES (?,?, 'completed')", [c, 34]);
  await db.query('INSERT INTO order_items (order_id, ebook_id, price) VALUES (?,1,34)', [o.insertId]);
  await db.query("INSERT INTO payments (order_id, method, amount) VALUES (?, 'Easypaisa Account', 34)", [o.insertId]);
  const g = await addUser('Govinda', 'customer', 'govinda', 'govinda123', 'govinda@example.com');
  const [o2] = await db.query("INSERT INTO orders (customer_id, total_amount, status) VALUES (?,345,'completed')", [g]);
  await db.query('INSERT INTO order_items (order_id, ebook_id, price) VALUES (?,2,345)', [o2.insertId]);
  await db.query("INSERT INTO payments (order_id, method, amount) VALUES (?, 'JazzCash Account', 345)", [o2.insertId]);
  await db.query("INSERT INTO reviews (ebook_id, customer_id, rating, comment) VALUES (1,?,5,'Very clear explanations.'),(2,?,4,'Good for beginners.'),(3,?,5,'A timeless classic.')", [c, g, c]);
  console.log('Seeded.'); process.exit();
})();
