# Quick Reference Card

## 🎯 Fastest Way to Get Running (3 steps, 8 minutes)

### Terminal 1: Backend
```bash
cd backend
npm install
npm run migrate && npm run seed
npm run dev
```
✅ Server runs on: http://localhost:5000

### Terminal 2: Frontend  
```bash
cd frontend
npm install
npm run dev
```
✅ App runs on: http://localhost:3000

### Browser
Open: **http://localhost:3000**

---

## 🔑 Default Credentials

### Teachers (pick any one)
```
Email: NARASHIMA@cbit.edu.in
Pass:  NARASHIMA
---
Email: RAMIREDDY@cbit.edu.in
Pass:  RAMIREDDY
---
Email: PAVANI@cbit.edu.in
Pass:  PAVANI
```

### Students (60 available)
```
Email: 242P1A0501@cbit.edu.in
Pass:  242P1A0501
---
Email: 242P1A0560@cbit.edu.in
Pass:  242P1A0560
(Pattern: roll_number@cbit.edu.in)
```

---

## 📋 What You Get

| Role | Features |
|------|----------|
| **Teacher** | View/manage students, mark attendance, send messages, view analytics |
| **Student** | View attendance, charts, timetable, receive messages |
| **Both** | Update profile, smooth animations, responsive UI |

---

## 🔌 Key Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/login` | POST | Login |
| `/api/teacher/students` | GET | List students |
| `/api/attendance/mark` | POST | Mark attendance |
| `/api/messages/send` | POST | Send message |
| `/api/student/attendance` | GET | Get attendance |
| `/api/profile/me` | GET/PUT | Profile |

See `API_DOCUMENTATION.md` for full list.

---

## 🗂️ File Locations

| File | Purpose |
|------|---------|
| `backend/server.js` | Main backend app |
| `backend/.env.example` | Copy to `.env` and edit |
| `backend/scripts/seed.js` | Populate DB with sample data |
| `frontend/src/App.jsx` | Main React app |
| `frontend/src/pages/RoleSelect.jsx` | Login screen |
| `frontend/src/pages/TeacherDashboard.jsx` | Teacher UI |
| `frontend/src/pages/StudentDashboard.jsx` | Student UI |

---

## ⚙️ Setup .env File

Copy `backend/.env.example` to `backend/.env`:

```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_attendance
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=change_this_in_production
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
```

---

## 🗄️ Database Commands

```bash
# Create database
createdb smart_attendance

# Create tables
cd backend && npm run migrate

# Seed with 60 students + 3 teachers
npm run seed

# Connect to DB (for manual inspection)
psql -U postgres -d smart_attendance
```

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Port 5000 in use" | Change PORT in `.env` or kill process |
| "Cannot connect to DB" | Ensure PostgreSQL running, check `.env` |
| "Module not found" | Run `npm install` in both folders |
| "API calls fail" | Check backend running on 5000 |
| "Blank page" | Check browser console (F12) for errors |

See `SETUP_GUIDE.md` for detailed troubleshooting.

---

## 📊 Database Tables

```
users                    (id, email, role, password_hash)
├── teachers            (id, user_id, name, contact)
├── students            (id, user_id, roll_number, name)
├── classes             (id, name, teacher_id)
├── timetables          (id, class_id, week_day, subject)
├── attendance_records  (id, student_id, date, status)
└── messages            (id, from_teacher_id, body)
```

---

## 📚 Documentation

| File | Read This For |
|------|----------------|
| `INDEX.md` | Navigation guide |
| `README.md` | Project overview |
| `SETUP_GUIDE.md` | Installation steps |
| `IMPLEMENTATION_SUMMARY.md` | Technical details |
| `API_DOCUMENTATION.md` | All endpoints |
| `TESTING_CHECKLIST.md` | QA checklist |
| `sample_students.csv` | CSV format example |

---

## 🎨 UI Highlights

- ✅ Smooth animations on page transitions
- ✅ Color-coded status indicators (green=present, red=absent, yellow=late)
- ✅ Charts for attendance visualization
- ✅ Toast notifications for feedback
- ✅ Responsive design (mobile to desktop)
- ✅ Blue theme (#2563EB primary)

---

## 🔐 Security

- Passwords: Bcryptjs hashing with salt
- Auth: JWT tokens (24-hour expiry)
- Validation: Server + client-side
- Authorization: Role-based (student/teacher)
- Rate limiting: 5 login attempts per 15 min
- CORS: Configured for localhost

---

## ✨ Features

**20+ Features:**
- Role selection
- Email/password validation
- Teacher student management
- CSV file upload
- Daily attendance marking
- Bulk attendance marking
- Edit past records
- Attendance analytics
- Monthly statistics
- Attendance charts
- Timetable management
- Messaging (broadcast)
- Individual messaging
- Profile management
- Message inbox
- Status tracking
- Data export ready
- Responsive UI
- Smooth animations
- Toast notifications

---

## 🚀 Production Checklist

- [ ] Change JWT_SECRET
- [ ] Use strong DB password
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Configure CORS properly
- [ ] Setup database backups
- [ ] Monitor logs
- [ ] Setup SSL certificate

---

## 📞 Important Ports

- **Frontend:** 3000 (React dev server)
- **Backend:** 5000 (Express server)
- **Database:** 5432 (PostgreSQL)
- **API Base:** http://localhost:5000/api

---

## 💡 Pro Tips

1. Use browser DevTools (F12) to inspect API calls
2. Check PostgreSQL with: `psql -U postgres -d smart_attendance`
3. Seed always creates fresh data (clears old)
4. JWT tokens expire after 24 hours
5. Attendance changes visible immediately
6. Charts auto-update based on data
7. Use sample_students.csv for bulk upload

---

## 📱 Responsive Breakpoints

- **Desktop:** 1920x1080 ✅
- **Laptop:** 1366x768 ✅
- **Tablet:** 768x1024 ✅
- **Mobile:** 375x667 ✅

---

## 🎓 Login Flow

1. **Role Select** → Click Teacher or Student
2. **Enter Credentials** → Format: NAME@cbit.edu.in / PASSWORD
3. **JWT Token** → Saved in localStorage
4. **Dashboard** → Redirected based on role
5. **Auto-Redirect** → If token missing, go to login

---

## 📊 Sample Data Overview

**Teachers:** 3 (NARASHIMA, RAMIREDDY, PAVANI)
**Students:** 60 (242P1A0501 → 242P1A0560)
**Classes:** 1 (CSE-A)
**Timetable:** 5 days × 1 class per day
**Attendance:** 5 days of records (90% present)
**Messages:** 1 broadcast message

---

## 🎯 Getting Started Path

```
1. Read README.md (2 min)
   ↓
2. Follow SETUP_GUIDE.md (8 min)
   ↓
3. Login & test features (5 min)
   ↓
4. Review API_DOCUMENTATION.md (10 min)
   ↓
5. Use TESTING_CHECKLIST.md (15 min)
   ↓
✅ Done!
```

**Total time: ~40 minutes**

---

## 🔗 Quick Links

- Local App: http://localhost:3000
- API Health: http://localhost:5000/health
- Backend Logs: Terminal running `npm run dev`

---

## 📝 Environment Variables Quick Copy

```bash
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_attendance
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
```

---

**Version:** 1.0.0
**Status:** ✅ Complete
**Setup Time:** 8 minutes
**Ready to:** Build & Customize!

🎉 **You're all set!** Start with SETUP_GUIDE.md
