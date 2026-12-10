import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);

// Mark attendance (teacher only)
router.post('/mark', authorizeRole(['teacher']), async (req, res) => {
  try {
    const { student_id, class_id, date, status, remarks } = req.body;

    if (!student_id || !class_id || !date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(`
      INSERT INTO attendance_records (student_id, class_id, date, status, marked_by, remarks)
      VALUES ($1, $2, $3, $4, $5, $6)
      ON CONFLICT (student_id, class_id, date) DO UPDATE
      SET status = $4, marked_by = $5, remarks = $6
      RETURNING *
    `, [student_id, class_id, date, status, req.user.profileId, remarks || null]);

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
});

// Bulk mark attendance
router.post('/mark-bulk', authorizeRole(['teacher']), async (req, res) => {
  try {
    const { class_id, date, attendance_data } = req.body;

    if (!class_id || !date || !Array.isArray(attendance_data)) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const results = [];
    for (const record of attendance_data) {
      const { student_id, status } = record;

      if (!['present', 'absent', 'late'].includes(status)) {
        continue;
      }

      const result = await pool.query(`
        INSERT INTO attendance_records (student_id, class_id, date, status, marked_by)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (student_id, class_id, date) DO UPDATE
        SET status = $4, marked_by = $5
        RETURNING *
      `, [student_id, class_id, date, status, req.user.profileId]);

      results.push(result.rows[0]);
    }

    res.json({ message: `${results.length} attendance records updated`, records: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
});

// Get attendance record
router.get('/:record_id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM attendance_records WHERE id = $1',
      [req.params.record_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Record not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch record' });
  }
});

// Update attendance (teacher only)
router.put('/:record_id', authorizeRole(['teacher']), async (req, res) => {
  try {
    const { status, remarks } = req.body;

    if (!status || !['present', 'absent', 'late'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const result = await pool.query(
      'UPDATE attendance_records SET status = $1, remarks = $2 WHERE id = $3 RETURNING *',
      [status, remarks || null, req.params.record_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Record not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update record' });
  }
});

// Get class attendance
router.get('/class/:class_id', async (req, res) => {
  try {
    const { month } = req.query;
    let dateFilter = '';
    let params = [req.params.class_id];

    if (month) {
      dateFilter = 'AND DATE_TRUNC(\'month\', ar.date) = TO_DATE($2, \'YYYY-MM\')';
      params.push(month);
    }

    const result = await pool.query(`
      SELECT ar.* FROM attendance_records ar
      WHERE ar.class_id = $1 ${dateFilter}
      ORDER BY ar.date DESC, ar.student_id
    `, params);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

export default router;
