import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'matcharea_secret_key';

// Middleware
app.use(cors());
app.use(express.json());

// ========================
// MIDDLEWARE JWT ADMIN
// ========================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Akses ditolak. Token tidak ditemukan.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Token tidak valid atau sudah kedaluwarsa.' });
  }
};

// ========================
// PUBLIC ROUTES
// ========================
app.get('/', (req, res) => {
  res.json({ message: 'Matcharea API is running!' });
});

// Ambil daftar menu (bisa filter kategori)
app.get('/api/products', async (req, res) => {
  try {
    const { category } = req.query;
    let result;

    if (category && category !== 'All') {
      result = await pool.query(
        'SELECT * FROM products WHERE category = $1 ORDER BY id ASC',
        [category]
      );
    } else {
      result = await pool.query('SELECT * FROM products ORDER BY id ASC');
    }

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil data produk.' });
  }
});

// Buat pesanan baru dari Cart / Custom Matcha Builder
app.post('/api/orders', async (req, res) => {
  try {
    const { customer_name, items, total_price } = req.body;
    if (!customer_name || !items || items.length === 0) {
      return res.status(400).json({ message: 'Data pesanan tidak lengkap.' });
    }

    const result = await pool.query(
      `INSERT INTO orders (customer_name, items, total_price, status)
       VALUES ($1, $2, $3, 'pending') RETURNING *`,
      [customer_name, JSON.stringify(items), total_price]
    );

    res.status(201).json({
      message: 'Pesanan berhasil dibuat!',
      order: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal membuat pesanan.' });
  }
});

// Cek status pesanan untuk pelanggan (Order Tracker)
app.get('/api/orders/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT id, customer_name, items, total_price, status, created_at FROM orders WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Nomor pesanan tidak ditemukan.' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mencari pesanan. Pastikan nomor pesanan berupa angka.' });
  }
});

// ========================
// AUTH ROUTES (ADMIN)
// ========================
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username dan password wajib diisi.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO admins (username, password) VALUES ($1, $2) RETURNING id, username',
      [username, hashedPassword]
    );

    res.status(201).json({ message: 'Admin berhasil dibuat.', admin: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal membuat admin (username mungkin sudah dipakai).' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await pool.query('SELECT * FROM admins WHERE username = $1', [username]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Username atau password salah.' });
    }

    const admin = result.rows[0];
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Username atau password salah.' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: 'Login berhasil.', token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Terjadi kesalahan saat login.' });
  }
});

// ========================
// ADMIN PROTECTED ROUTES
// ========================

// Ambil semua pesanan masuk
app.get('/api/admin/orders', verifyToken, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal mengambil data pesanan.' });
  }
});

// Update status pesanan (pending -> diproses -> selesai)
app.patch('/api/admin/orders/:id/status', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowedStatus = ['pending', 'diproses', 'selesai'];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({ message: 'Status tidak valid.' });
    }

    const result = await pool.query(
      'UPDATE orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Pesanan tidak ditemukan.' });
    }

    res.json({ message: 'Status pesanan diperbarui.', order: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal memperbarui status pesanan.' });
  }
});

// Tambah produk baru
app.post('/api/admin/products', verifyToken, async (req, res) => {
  try {
    const { name, category, grade, description, price, image_url } = req.body;
    const result = await pool.query(
      `INSERT INTO products (name, category, grade, description, price, image_url)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [name, category, grade, description, price, image_url]
    );

    res.status(201).json({ message: 'Produk berhasil ditambahkan.', product: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal menambahkan produk.' });
  }
});

// Edit produk
app.put('/api/admin/products/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, grade, description, price, image_url } = req.body;

    const result = await pool.query(
      `UPDATE products
       SET name = $1, category = $2, grade = $3, description = $4, price = $5, image_url = $6
       WHERE id = $7 RETURNING *`,
      [name, category, grade, description, price, image_url, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }

    res.json({ message: 'Produk berhasil diperbarui.', product: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal memperbarui produk.' });
  }
});

// Hapus produk
app.delete('/api/admin/products/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }

    res.json({ message: 'Produk berhasil dihapus.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Gagal menghapus produk.' });
  }
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server Matcharea berjalan di http://localhost:${PORT}`);
});