const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('Gagal konek ke PostgreSQL:', err.message);
  } else {
    console.log('Berhasil terhubung ke database matcharea_db');
    release();
  }
});

module.exports = pool;