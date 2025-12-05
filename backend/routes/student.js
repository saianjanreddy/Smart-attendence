import express from 'express';
import pool from '../config/database.js';
import { authenticateToken, authorizeRole } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticateToken);
router.use(authorizeRole(['student']));

// Get student's timetable
router.get('/timetable', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT t.* FROM timetables t
      JOIN students s ON s.class_id = t.class_id
      WHERE s.user_id = $1
      ORDER BY 
        CASE 
          WHEN t.week_day = 'Monday' THEN 1
          WHEN t.week_day = 'Tuesday' THEN 2
          WHEN t.week_day = 'Wednesday' THEN 3
          WHEN t.week_day = 'Thursday' THEN 4
          WHEN t.week_day = 'Friday' THEN 5
          ELSE 6
        END,
        t.start_time
    `, [req.user.userId]);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch timetable' });
  }
});

// Get student's attendance
router.get('/attendance', async (req, res) => {
  try {
    const { month } = req.query;

    let dateFilter = '';
    let params = [req.user.userId];

    if (month) {
      dateFilter = 'AND DATE_TRUNC(\'month\', ar.date) = TO_DATE($2, \'YYYY-MM\')';
      params.push(month);
    }

    const result = await pool.query(`
      SELECT ar.* FROM attendance_records ar
      JOIN students s ON ar.student_id = s.id
      WHERE s.user_id = $1 ${dateFilter}
      ORDER BY ar.date DESC
    `, params);

    // Calculate statistics
    const totalDays = result.rows.length;
    const presentDays = result.rows.filter(r => r.status === 'present').length;
    const absentDays = result.rows.filter(r => r.status === 'absent').length;
    const lateDays = result.rows.filter(r => r.status === 'late').length;
    const percentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(2) : 0;

    res.json({
      records: result.rows,
      statistics: {
        total_days: totalDays,
        present_days: presentDays,
        absent_days: absentDays,
        late_days: lateDays,
        attendance_percentage: percentage
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

export default router;
