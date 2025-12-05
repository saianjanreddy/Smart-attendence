# 🔴 PostgreSQL Connection Error - Fix Guide

## Problem
**Error:** `ECONNREFUSED - connect to localhost:5432`
**Reason:** PostgreSQL database server is not running

---

## ✅ Solution 1: Start PostgreSQL (Windows)

### If you installed PostgreSQL with default settings:

**Option A - Using Services (Recommended):**
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find **"postgresql-x64-xx"** (where xx is version)
4. Right-click → **Start**
5. Status should change to "Running"

**Option B - Using Command Line:**
```powershell
# Run as Administrator
net start postgresql-x64-15

# If version is different, use:
# net start postgresql-x64-13
# net start postgresql-x64-14
```

**Option C - Using pgAdmin:**
1. Open pgAdmin (should be on your Start menu)
2. Look for connection status in the interface
3. If disconnected, click to reconnect

---

## ✅ Solution 2: Check PostgreSQL Installation

**Verify PostgreSQL is installed:**
```powershell
psql --version
```

Should return: `psql (PostgreSQL) XX.X`

**If not installed:**
- Download from: https://www.postgresql.org/download/windows/
- Run installer with default settings
- Default username: `postgres`
- Default password: (you set this during installation)

---

## ✅ Solution 3: Create Database

Once PostgreSQL is running, create the database:

**Via Command Line:**
```powershell
# Login to PostgreSQL (Windows)
psql -U postgres

# Then in psql prompt:
CREATE DATABASE smart_attendance;
\q
```

**Via pgAdmin GUI:**
1. Open pgAdmin
2. Right-click on "Databases" → Create → Database
3. Name: `smart_attendance`
4. Click Create

---

## ✅ Solution 4: Update .env File (If Needed)

Check your `.env` file matches your PostgreSQL setup:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_attendance
DB_USER=postgres
DB_PASSWORD=your_postgres_password  ← Change this!
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
```

**Common Issues:**
- Wrong password
- Wrong username (default is `postgres`)
- Database doesn't exist

---

## ✅ Troubleshooting Checklist

- [ ] PostgreSQL service is running (check Services)
- [ ] Database `smart_attendance` exists
- [ ] `.env` has correct credentials
- [ ] Port 5432 is not blocked by firewall
- [ ] Restarted the backend server after changes

---

## 🔧 After Fixing PostgreSQL

Once PostgreSQL is running:

```powershell
# Run seed to create tables and add test data
cd backend
node scripts/seed.js

# Then start the server
npm run dev
```

---

## 📞 Still Having Issues?

Try these commands to diagnose:

```powershell
# Check if PostgreSQL service exists
Get-Service postgresql-x64-*

# Check if port 5432 is listening
netstat -ano | findstr 5432

# Try connecting directly
psql -U postgres -h localhost
```

**If all else fails:**
- Restart your computer
- Reinstall PostgreSQL
- Check Windows Firewall settings

