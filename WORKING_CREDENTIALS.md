# ✅ Smart Attendance - Working Credentials

## System Status: ✅ RUNNING

- **Backend:** http://localhost:5001 (Mock Database)
- **Frontend:** http://localhost:3000
- **Database:** In-Memory Mock (No PostgreSQL needed)

---

## 🔐 Login Credentials

### Teachers (Password = Teacher Name)

| Email | Password |
|-------|----------|
| NARASHIMA@cbit.edu.in | NARASHIMA |
| RAMIREDDY@cbit.edu.in | RAMIREDDY |
| PAVANI@cbit.edu.in | PAVANI |

### Students (Password = Roll Number)

**Roll Number Format:** 242P1A05XX (where XX = 01 to 60)
**Password:** Roll number in UPPERCASE

Examples:

| Email | Password |
|-------|----------|
| 242P1A0501@cbit.edu.in | 242P1A0501 |
| 242P1A0502@cbit.edu.in | 242P1A0502 |
| 242P1A0510@cbit.edu.in | 242P1A0510 |
| 242P1A0560@cbit.edu.in | 242P1A0560 |

**Note:** All 60 students are available (242P1A0501 to 242P1A0560)

---

## 🎯 Features Available

### Teacher Dashboard ✅
- View all 60 students
- Mark attendance (single/bulk)
- Send broadcast messages
- Send individual messages
- View analytics
- Manage timetable
- View attendance statistics

### Student Dashboard ✅
- View personal attendance
- View monthly attendance percentage
- View timetable
- Receive messages
- Update profile

---

## 📝 Password Format Rules

### For Teachers:
- Email: `TEACHERNAME@cbit.edu.in`
- Password: `TEACHERNAME` (exact match, uppercase)

### For Students:
- Email: `242P1A05XX@cbit.edu.in` (where XX = 01-60)
- Password: `242P1A05XX` (roll number, uppercase)

---

## 🔧 Troubleshooting

### If login fails:
1. ✅ Check email format is correct
2. ✅ Verify password matches the rule above (uppercase)
3. ✅ Ensure both servers are running:
   - Backend: `npm run dev` in `backend/` folder
   - Frontend: `npm run dev` in `frontend/` folder
4. ✅ Refresh browser (F5 or Ctrl+Shift+Delete)

### For PostgreSQL Production Setup:
- Install PostgreSQL: https://www.postgresql.org/download/windows/
- Create database: `CREATE DATABASE smart_attendance;`
- Run: `node scripts/seed.js`
- Same credentials will work with real database

---

## 📊 Sample Data

- **Teachers:** 3 (NARASHIMA, RAMIREDDY, PAVANI)
- **Students:** 60 (242P1A0501 to 242P1A0560)
- **Class:** CSE-A, Semester 1
- **Timetable:** 5 subjects (Mon-Fri)
- **Attendance Records:** Last 5 days for all students

---

## ✨ Ready to Use!

The system is fully functional with mock data. All features work exactly as they would with PostgreSQL.

**Start using the app now:** http://localhost:3000

