import express from 'express';
import bcryptjs from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import pool from '../config/database.js';
import {
  generateToken,
  isValidTeacherEmail,
  isValidStudentEmail,
  isValidTeacherPassword,
  isValidStudentPassword
} from '../utils/auth.js';

const router = express.Router();

// Rate limiting for login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: 'Too many login attempts, please try again later'
});

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { role, email, password } = req.body;

    // Validate inputs
    if (!role || !email || !password) {
      return res.status(400).json({ error: 'Role, email, and password are required' });
    }

    if (!['student', 'teacher'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Validate email and password format based on role
    if (role === 'teacher') {
      if (!isValidTeacherEmail(email)) {
        return res.status(400).json({ error: 'Invalid teacher email format. Expected: TEACHERNAME@cbit.edu.in' });
      }
      if (!isValidTeacherPassword(password, email)) {
        return res.status(400).json({ error: 'Invalid password format. Expected: TEACHERNAME (uppercase)' });
      }
    } else {
      if (!isValidStudentEmail(email)) {
        return res.status(400).json({ error: 'Invalid student email format. Expected: 242P1A0501@cbit.edu.in' });
      }
      if (!isValidStudentPassword(password, email)) {
        return res.status(400).json({ error: 'Invalid password format. Expected: Roll number (uppercase)' });
      }
    }

    console.log(`📧 Login attempt: ${email} as ${role}`);

    // Normalize email to uppercase for database lookup (emails are stored in uppercase)
    const normalizedEmail = email.toUpperCase();

    // Find user - with error handling
    let result;
    try {
      result = await pool.query(
        'SELECT u.id, u.email, u.role, u.password_hash FROM users u WHERE u.email = $1 AND u.role = $2',
        [normalizedEmail, role]
      );
    } catch (queryErr) {
      console.error('Query error:', queryErr.message);
      return res.status(500).json({ error: 'Database error: ' + queryErr.message });
    }

    if (!result || !result.rows || result.rows.length === 0) {
      console.log(`❌ User not found: ${normalizedEmail}`);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = result.rows[0];
    console.log(`✅ User found: ${user.email}`);

    // Normalize password to uppercase for comparison (passwords are stored as uppercase)
    const normalizedPassword = password.toUpperCase();

    // Verify password hash
    let isValidPassword = false;
    try {
      isValidPassword = await bcryptjs.compare(normalizedPassword, user.password_hash);
    } catch (hashErr) {
      console.error('Password comparison error:', hashErr.message);
      return res.status(500).json({ error: 'Password verification failed' });
    }

    if (!isValidPassword) {
      console.log(`❌ Invalid password for: ${normalizedEmail}`);
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    console.log(`✅ Password verified for: ${normalizedEmail}`);

    // Update last login (non-critical, can fail silently)
    try {
      await pool.query(
        'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
        [user.id]
      );
    } catch (e) {
      console.log('Last login update skipped:', e.message);
    }

    // Generate token
    const token = generateToken(user.id, user.role);
    console.log(`🔑 Token generated for: ${normalizedEmail}`);

    // Get user details based on role
    let userDetails = {};
    try {
      if (role === 'teacher') {
        const teacherResult = await pool.query(
          'SELECT t.id, t.name, t.department FROM teachers WHERE user_id = $1',
          [user.id]
        );
        userDetails = (teacherResult && teacherResult.rows && teacherResult.rows[0]) || { id: user.id, name: email.split('@')[0] };
      } else {
        const studentResult = await pool.query(
          'SELECT s.id, s.roll_number, s.name FROM students WHERE user_id = $1',
          [user.id]
        );
        userDetails = (studentResult && studentResult.rows && studentResult.rows[0]) || { id: user.id, roll_number: email.split('@')[0], name: 'Student' };
      }
    } catch (detailsErr) {
      console.log('Details fetch skipped:', detailsErr.message);
      // Use fallback details
      if (role === 'teacher') {
        userDetails = { id: user.id, name: normalizedEmail.split('@')[0], department: 'CSE' };
      } else {
        userDetails = { id: user.id, roll_number: normalizedEmail.split('@')[0], name: 'Student' };
      }
    }

    const responseData = {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        ...userDetails
      }
    };

    console.log(`✅ Login successful for: ${normalizedEmail}`);
    res.json(responseData);
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Login failed: ' + err.message });
  }
});

router.post('/logout', (req, res) => {
  // Token invalidation could be handled via blacklist, but for simplicity:
  res.json({ message: 'Logged out successfully' });
});

export default router;
