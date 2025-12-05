import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// DEBUG: List all users
router.get('/debug/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    console.log('✅ Debug: Retrieved users:', result.rowCount);
    res.json({ 
      count: result.rowCount,
      users: result.rows 
    });
  } catch (err) {
    console.error('❌ Debug error (users):', err.message);
    res.status(500).json({ error: err.message });
  }
});

// DEBUG: List all students
router.get('/debug/students', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students');
    console.log('✅ Debug: Retrieved students:', result.rowCount);
    res.json({ 
      count: result.rowCount,
      students: result.rows 
    });
  } catch (err) {
    console.error('❌ Debug error (students):', err.message);
    res.status(500).json({ error: err.message });
  }
});

// DEBUG: Try to login with student
router.post('/debug/test-student-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Test user lookup
    const userResult = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    console.log('🔍 Looking for user with email:', email);
    console.log('📊 Query result:', userResult);
    
    if (userResult.rowCount === 0) {
      return res.status(401).json({ error: 'User not found' });
    }
    
    const user = userResult.rows[0];
    console.log('✅ User found:', user);
    
    // Test student details lookup
    const studentResult = await pool.query('SELECT * FROM students WHERE user_id = $1', [user.id]);
    console.log('👤 Student lookup result:', studentResult);
    
    if (studentResult.rowCount === 0) {
      return res.status(401).json({ error: 'Student details not found' });
    }
    
    res.json({ 
      user,
      student: studentResult.rows[0]
    });
  } catch (err) {
    console.error('❌ Test login error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
