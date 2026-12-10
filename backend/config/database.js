import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const sslEnabled = process.env.DB_SSL === 'true'
  || (process.env.DB_SSL !== 'false' && process.env.NODE_ENV === 'production');
const ssl = sslEnabled
  ? { rejectUnauthorized: false }
  : undefined;

const pool = new Pool({
  ...(process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL }
    : {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT || 5432),
        database: process.env.DB_NAME || 'smart_attendance',
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD
      }),
  ssl,
  max: Number(process.env.DB_POOL_MAX || 10)
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL pool error:', err);
});

export default pool;
