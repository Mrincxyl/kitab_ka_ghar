require('dotenv').config();
const express = require('express'); const cors = require('cors');
const app = express(); app.use(cors()); app.use(express.json());
app.use('/uploads', (req, res, next) => req.path.toLowerCase().endsWith('.pdf') ? res.status(403).end() : next()); // PDFs only via /api/me/file
app.use('/uploads', express.static('uploads'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/books', require('./routes/books'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/recommend', require('./routes/recommend'));
app.use('/api/me', require('./routes/me'));
app.use('/api/users', require('./routes/users'));
app.listen(process.env.PORT, () => console.log('KitabGhar API on port ' + process.env.PORT));
