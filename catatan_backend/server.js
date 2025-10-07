const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Koneksi Database
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('✅ Connected to MySQL Database');
});

// ==================== API ENDPOINTS ====================

// 1. GET semua catatan
app.get('/api/notes', (req, res) => {
  const sql = 'SELECT * FROM notes ORDER BY created_at DESC';
  
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// 2. GET satu catatan berdasarkan ID
app.get('/api/notes/:id', (req, res) => {
  const sql = 'SELECT * FROM notes WHERE id = ?';
  
  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    res.json(results[0]);
  });
});

// 3. POST (Create) catatan baru
app.post('/api/notes', (req, res) => {
  const { title, content } = req.body;
  
  // Validasi
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  
  const sql = 'INSERT INTO notes (title, content) VALUES (?, ?)';
  
  db.query(sql, [title, content], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    res.status(201).json({
      message: 'Note created successfully',
      id: result.insertId
    });
  });
});

// 4. PUT (Update) catatan
app.put('/api/notes/:id', (req, res) => {
  const { title, content } = req.body;
  
  // Validasi
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  
  const sql = 'UPDATE notes SET title = ?, content = ? WHERE id = ?';
  
  db.query(sql, [title, content, req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    res.json({ message: 'Note updated successfully' });
  });
});

// 5. DELETE catatan
app.delete('/api/notes/:id', (req, res) => {
  const sql = 'DELETE FROM notes WHERE id = ?';
  
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Note not found' });
    }
    
    res.json({ message: 'Note deleted successfully' });
  });
});

// 6. SEARCH catatan
app.get('/api/notes/search/:keyword', (req, res) => {
  const keyword = `%${req.params.keyword}%`;
  const sql = 'SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY created_at DESC';
  
  db.query(sql, [keyword, keyword], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: '📝 Catatan API Server is running!' });
});

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});