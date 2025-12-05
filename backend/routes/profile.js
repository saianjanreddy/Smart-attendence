import express from 'express';
import pool from '../config/database.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);

// Get current user profile
router.get('/me', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, email, role FROM users WHERE id = $1',
      [req.user.userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result.rows[0];

    if (req.user.role === 'teacher') {
      const teacherResult = await pool.query(
        'SELECT * FROM teachers WHERE user_id = $1',
        [req.user.userId]
      );
      user.details = teacherResult.rows[0] || {};
    } else {
      const studentResult = await pool.query(
        'SELECT * FROM students WHERE user_id = $1',
        [req.user.userId]
      );
      user.details = studentResult.rows[0] || {};
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
router.put('/me', async (req, res) => {
  try {
    const { name, contact, department, profile_photo_url } = req.body;

    if (req.user.role === 'teacher') {
      const result = await pool.query(
        'UPDATE teachers SET name = COALESCE($1, name), contact = COALESCE($2, contact), department = COALESCE($3, department), profile_photo_url = COALESCE($4, profile_photo_url) WHERE user_id = $5 RETURNING *',
        [name, contact, department, profile_photo_url, req.user.userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Profile not found' });
      }

      res.json(result.rows[0]);
    } else {
      const result = await pool.query(
        'UPDATE students SET name = COALESCE($1, name), profile_photo_url = COALESCE($2, profile_photo_url) WHERE user_id = $3 RETURNING *',
        [name, profile_photo_url, req.user.userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Profile not found' });
      }

      res.json(result.rows[0]);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export default router;
