import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);

// Send message (teacher only)
router.post('/send', authorizeRole(['teacher']), async (req, res) => {
  try {
    const { subject, body, to_student_id, is_broadcast } = req.body;

    if (!subject || !body) {
      return res.status(400).json({ error: 'Subject and body are required' });
    }

    if (!is_broadcast && !to_student_id) {
      return res.status(400).json({ error: 'Specify recipient or set as broadcast' });
    }

    const result = await pool.query(
      'INSERT INTO messages (from_teacher_id, to_student_id, subject, body, is_broadcast) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [req.user.profileId, to_student_id || null, subject, body, is_broadcast || false]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Get messages for student
router.get('/me', authorizeRole(['student']), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT m.*, t.name as teacher_name
      FROM messages m
      JOIN teachers t ON m.from_teacher_id = t.id
      WHERE m.is_broadcast = TRUE OR m.to_student_id = (
        SELECT id FROM students WHERE user_id = $1
      )
      ORDER BY m.created_at DESC
    `, [req.user.userId]);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Get messages for teacher
router.get('/sent', authorizeRole(['teacher']), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT m.*,
        CASE WHEN m.is_broadcast THEN 'All Students' ELSE s.name END as recipient_name
      FROM messages m
      LEFT JOIN students s ON m.to_student_id = s.id
      WHERE m.from_teacher_id = $1
      ORDER BY m.created_at DESC
    `, [req.user.profileId]);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
