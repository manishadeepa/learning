import express from 'express';
import cors from 'cors';
import pool from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

// Users API
app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, username as name, password, role, department, class FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login bypass sync
app.post('/api/login', async (req, res) => {
  const { name, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT username as name, role FROM users WHERE username = ? AND password = ?', [name, password]);
    if (rows.length > 0) {
      res.json({ success: true, user: rows[0] });
    } else {
      res.json({ success: false, message: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Signup
app.post('/api/signup', async (req, res) => {
  const { name, password, role, department, className } = req.body;
  try {
    await pool.query(
      'INSERT INTO users (username, password, role, department, class) VALUES (?, ?, ?, ?, ?)',
      [name, password, role, department || null, className || null]
    );
    res.json({ success: true });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      res.json({ success: false, message: 'Username already taken' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

// Subjects API
app.get('/api/subjects', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM subjects');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/subjects', async (req, res) => {
  const { id, name, staff_username } = req.body;
  try {
    await pool.query('INSERT INTO subjects (id, name, staff_username) VALUES (?, ?, ?)', [id, name, staff_username]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Courses API
app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses');
    const defaultQuiz = [
      { question: "What is the primary purpose of this topic?", options: ["Create visual interfaces", "Manage databases", "Compile code"], answer: 0 }
    ];
    const courses = rows.map(c => ({
      ...c,
      quiz: defaultQuiz
    }));
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/courses', async (req, res) => {
  const { id, title, difficulty, subject_id, thumbnail } = req.body;
  try {
    await pool.query('INSERT INTO courses (id, title, difficulty, subject_id, thumbnail) VALUES (?, ?, ?, ?, ?)', [id, title, difficulty, subject_id, thumbnail]);
    res.json({ success: true });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/courses/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM courses WHERE id = ?', [id]);
    res.json({ success: true });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
});

// Attempts API
app.get('/api/attempts', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT courseId, userName, score, attemptDate as date FROM attempts');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/attempts', async (req, res) => {
  const { courseId, userName, score } = req.body;
  try {
    await pool.query('INSERT INTO attempts (courseId, userName, score) VALUES (?, ?, ?)', [courseId, userName, score]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Backend server running on http://localhost:3000');
});
