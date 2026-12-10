import { verifyToken } from '../utils/auth.js';
import pool from '../config/database.js';

export const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
  if (!['teacher', 'student'].includes(decoded.role)) {
    return res.status(403).json({ error: 'Invalid user role' });
  }

  try {
    const table = decoded.role === 'teacher' ? 'teachers' : 'students';
    const profile = await pool.query(
      `SELECT id FROM ${table} WHERE user_id = $1`,
      [decoded.userId]
    );
    if (profile.rows.length === 0) {
      return res.status(403).json({ error: 'User profile not found' });
    }

    req.user = { ...decoded, profileId: profile.rows[0].id };
    next();
  } catch (err) {
    next(err);
  }
};

export const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied' });
    }
    next();
  };
};
