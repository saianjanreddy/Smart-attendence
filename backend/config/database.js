import pg from 'pg';
import dotenv from 'dotenv';
import simpleDB from './simpleDatabase.js';

dotenv.config();

const { Pool } = pg;

let pool;

// Always use simple database (no PostgreSQL dependency)
pool = simpleDB;
console.log('✅ Using in-memory simple database');

export default pool;
