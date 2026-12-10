import express from 'express';
import multer from 'multer';
import csv from 'csv-parser';
import { Readable } from 'stream';
import bcryptjs from 'bcryptjs';
import pool from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.use(authenticateToken);
router.use(authorizeRole(['teacher']));

// Get all students
router.get('/students', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT s.id, s.roll_number, s.name, s.batch, u.email
      FROM students s
      JOIN users u ON s.user_id = u.id
      ORDER BY s.roll_number
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// Upload students CSV
router.post('/upload-students', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const students = [];
    const errors = [];

    Readable.from([req.file.buffer])
      .pipe(csv())
      .on('data', (row) => {
        if (row.roll_number && row.name && row.email) {
          students.push(row);
        } else {
          errors.push('Invalid row format');
        }
      })
      .on('end', async () => {
        try {
          for (const student of students) {
            // Check if student already exists
            const existingResult = await pool.query(
              'SELECT id FROM users WHERE email = $1',
              [student.email]
            );

            if (existingResult.rows.length === 0) {
              // Create new user
              const passwordHash = await bcryptjs.hash(student.roll_number, 10);
              const userResult = await pool.query(
                'INSERT INTO users (email, role, password_hash) VALUES ($1, $2, $3) RETURNING id',
                [student.email, 'student', passwordHash]
              );

              // Create student record
              await pool.query(
                'INSERT INTO students (user_id, roll_number, name, batch) VALUES ($1, $2, $3, $4)',
                [userResult.rows[0].id, student.roll_number, student.name, student.batch || '2024']
              );
            }
          }

          res.json({
            message: `${students.length} students uploaded successfully`,
            uploaded: students.length,
            errors: errors.length > 0 ? errors : null
          });
        } catch (err) {
          console.error(err);
          res.status(500).json({ error: 'Failed to process students' });
        }
      })
      .on('error', (err) => {
        res.status(400).json({ error: 'Invalid CSV format' });
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'File upload failed' });
  }
});

// Create timetable
router.post('/timetable', async (req, res) => {
  try {
    const { class_id, week_day, start_time, end_time, subject } = req.body;

    if (!class_id || !week_day || !start_time || !end_time || !subject) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      'INSERT INTO timetables (class_id, uploaded_by, week_day, start_time, end_time, subject) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [class_id, req.user.profileId, week_day, start_time, end_time, subject]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create timetable' });
  }
});

// Get class attendance analytics
router.get('/analytics/class/:class_id', async (req, res) => {
  try {
    const { class_id } = req.params;
    const { month } = req.query;

    let dateFilter = '';
    if (month) {
      dateFilter = `AND DATE_TRUNC('month', ar.date) = TO_DATE($2, 'YYYY-MM')`;
    }

    const query = `
      SELECT
        s.id,
        s.roll_number,
        s.name,
        COUNT(ar.id) as total_days,
        SUM(CASE WHEN ar.status = 'present' THEN 1 ELSE 0 END) as present_days,
        SUM(CASE WHEN ar.status = 'absent' THEN 1 ELSE 0 END) as absent_days,
        SUM(CASE WHEN ar.status = 'late' THEN 1 ELSE 0 END) as late_days,
        ROUND(COALESCE(
          100.0 * SUM(CASE WHEN ar.status = 'present' THEN 1 ELSE 0 END) / NULLIF(COUNT(ar.id), 0),
          0
        ), 2) as attendance_percentage
      FROM students s
      LEFT JOIN attendance_records ar ON s.id = ar.student_id AND ar.class_id = $1 ${dateFilter}
      GROUP BY s.id, s.roll_number, s.name
      ORDER BY s.roll_number
    `;

    const params = [class_id];
    if (month) params.push(month);

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

export default router;
