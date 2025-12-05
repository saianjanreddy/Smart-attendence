# 🚀 Quick Start Guide - Smart Attendance

## Prerequisites
- **Node.js** (v14+) - [Download](https://nodejs.org/)
- **PostgreSQL** (v12+) - [Download](https://www.postgresql.org/)
- **Git** - [Download](https://git-scm.com/)

---

## ⚡ Fastest Setup (Automated)

### Windows:
```powershell
cd "c:\Users\saianjan reddy\OneDrive\Documents\GitHub\Smart attendence"
.\setup.bat
```

### Mac/Linux:
```bash
cd ~/Documents/GitHub/Smart\ attendence
./setup.sh
```

---

## 📋 Manual Setup (Step-by-Step)

### Step 1: Create PostgreSQL Database

```sql
-- Open PostgreSQL command line (psql)
CREATE DATABASE smart_attendance;
```

Or use pgAdmin GUI to create database.

### Step 2: Configure Backend

```powershell
cd "c:\Users\saianjan reddy\OneDrive\Documents\GitHub\Smart attendence\backend"
```

Create `.env` file:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_attendance
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=24h
PORT=5000
```

Install dependencies:
```powershell
npm install
```

Run migrations:
```powershell
npm run migrate
```

Seed sample data:
```powershell
npm run seed
```

Start backend server:
```powershell
npm run dev
```

✅ Backend runs on `http://localhost:5000`

### Step 3: Configure Frontend

**In a NEW terminal/PowerShell window:**

```powershell
cd "c:\Users\saianjan reddy\OneDrive\Documents\GitHub\Smart attendence\frontend"
```

Install dependencies:
```powershell
npm install
```

Start frontend server:
```powershell
npm run dev
```

✅ Frontend runs on `http://localhost:3000`

### Step 4: Open in Browser

Go to: **http://localhost:3000**

---

## 🔐 Default Credentials

### Teachers:
| Email | Password |
|-------|----------|
| NARASHIMA@cbit.edu.in | NARASHIMA |
| RAMIREDDY@cbit.edu.in | RAMIREDDY |
| PAVANI@cbit.edu.in | PAVANI |

### Students:
| Email | Password |
|-------|----------|
| 242P1A0501@cbit.edu.in | STUDENT123 |
| 242P1A0502@cbit.edu.in | STUDENT123 |
| (Roll numbers: 242P1A0501 - 242P1A0560) | (All use STUDENT123) |

---

## ❌ Troubleshooting

### Issue: "Port 3000 already in use"
**Solution:** Change port in `frontend/vite.config.js`:
```javascript
server: {
  port: 3001,  // Change to different port
}
```

### Issue: "Port 5000 already in use"
**Solution:** Create `backend/.env`:
```
PORT=5001  # Change to different port
```

### Issue: "Cannot connect to database"
**Steps:**
1. Verify PostgreSQL is running
2. Check `.env` credentials match your PostgreSQL setup
3. Ensure database `smart_attendance` exists
4. Run: `npm run migrate` to create tables

### Issue: "npm install fails"
**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete old packages
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

### Issue: "Module not found" errors
**Solution:**
```powershell
# In both backend and frontend folders
npm install
```

### Issue: "Cannot GET /" in browser
**Check if servers are running:**
```powershell
# Check for Node processes
Get-Process node

# Should show:
# node.exe running on port 3000 (frontend)
# node.exe running on port 5000 (backend)
```

If not running, go back to backend/frontend folders and run `npm run dev`

---

## 📊 Project Structure

```
Smart attendance/
├── backend/                    # Express.js server
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env                   # Create this!
│
├── frontend/                   # React app
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── index.html
│
├── README.md
├── SETUP_GUIDE.md
├── API_DOCUMENTATION.md
└── setup.bat / setup.sh        # Run this for auto setup
```

---

## 🎯 Features to Test

### Teacher Dashboard:
- ✅ View all students
- ✅ Upload students via CSV
- ✅ Mark attendance (single/bulk)
- ✅ Send messages (broadcast/individual)
- ✅ View analytics charts
- ✅ Manage timetable

### Student Dashboard:
- ✅ View attendance records
- ✅ View monthly attendance percentage
- ✅ View timetable
- ✅ Receive messages
- ✅ Update profile

---

## 📞 Support

**Need more help?**
- Check `SETUP_GUIDE.md` for detailed setup
- See `API_DOCUMENTATION.md` for API reference
- Review `TESTING_CHECKLIST.md` for test cases

---

## ✨ Tips

1. **Keep Both Servers Running:** Terminal 1 for backend, Terminal 2 for frontend
2. **Clear Cache:** Use `Ctrl+Shift+Del` in browser if changes don't show
3. **Check Console:** Right-click → Inspect → Console for error messages
4. **Restart if Needed:** Kill processes and restart servers

---

**Happy attending!** 🎓👨‍🏫
