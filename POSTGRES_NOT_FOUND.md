# ⚠️ PostgreSQL Not Installed

PostgreSQL is not found on your system. You have two options:

## Option 1: Install PostgreSQL (Recommended for Production)
1. Download: https://www.postgresql.org/download/windows/
2. Run installer with default settings
3. Note the password you set for `postgres` user
4. After installation, run: `node scripts/seed.js`

## Option 2: Use Mock Data (For Testing/Demo)
The system will use in-memory data without PostgreSQL.

**Continue with backend server - it will start with mock authentication.**

---

Would you like to:
- [A] Install PostgreSQL now (download link above)
- [B] Continue with mock data for testing
