# Setup & Installation Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js 16+ installed
- PostgreSQL 12+ installed and running
- Git installed

### Step 1: Clone/Download the Project
```bash
cd "c:\Users\saianjan reddy\OneDrive\Documents\GitHub"
# Already in Smart attendence folder
```

### Step 2: Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# EDIT .env file with your PostgreSQL credentials:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=smart_attendance
# DB_USER=postgres
# DB_PASSWORD=your_password
```

Create the database in PostgreSQL:
```bash
# Using PostgreSQL CLI
psql -U postgres -c "CREATE DATABASE smart_attendance;"

# OR in pgAdmin: Right-click Databases > Create > Database > smart_attendance
```

Now run migrations and seed the database:
```bash
# Create tables
npm run migrate

# Seed with sample data (3 teachers + 60 students)
npm run seed

# Start the backend server (runs on http://localhost:5000)
npm run dev
```

You should see: `🚀 Server running on http://localhost:5000`

### Step 3: Setup Frontend (in a new terminal)

```bash
cd frontend

# Install dependencies
npm install

# Start the frontend dev server (runs on http://localhost:3000)
npm run dev
```

You should see: `VITE v5.0.8 ready in 123 ms`

### Step 4: Access the Application

Open your browser and go to: **http://localhost:3000**

---

## Using the Application

### Role Selection Screen
- Click **Teacher** or **Student** button

### Teacher Login Credentials
Use any of these to login as a teacher:
- Email: `NARASHIMA@cbit.edu.in` / Password: `NARASHIMA`
- Email: `RAMIREDDY@cbit.edu.in` / Password: `RAMIREDDY`
- Email: `PAVANI@cbit.edu.in` / Password: `PAVANI`

### Student Login Credentials
Use any roll number 242P1A0501 through 242P1A0560:
- Email: `242P1A0501@cbit.edu.in` / Password: `242P1A0501`
- Email: `242P1A0502@cbit.edu.in` / Password: `242P1A0502`
- ... etc

---

## Backend Development

### Available Scripts

```bash
cd backend

# Development server with auto-reload
npm run dev

# Production server
npm start

# Create database tables
npm run migrate

# Seed sample data
npm run seed
```

### Environment Variables (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_attendance
DB_USER=postgres
DB_PASSWORD=password
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=24h
PORT=5000
NODE_ENV=development
```

### Database Info
- **Database:** smart_attendance
- **Tables:** users, students, teachers, classes, timetables, attendance_records, messages, roles
- **Authentication:** JWT tokens (24-hour expiry)

---

## Frontend Development

### Available Scripts

```bash
cd frontend

# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Tailwind CSS
The project uses Tailwind CSS. To customize:
- Edit `tailwind.config.js`
- Edit `src/index.css`

---

## Troubleshooting

### Issue: "Cannot find module" errors

**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install

# Same for frontend
cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Backend won't start - "listen EADDRINUSE :::5000"

**Solution:** Port 5000 is already in use. Either:
1. Kill the existing process:
   ```bash
   # Windows PowerShell
   Get-Process -Name node | Stop-Process -Force
   ```
2. Or change PORT in .env to 5001 and update frontend proxy

### Issue: Database connection error

**Solution:** Check your PostgreSQL:
```bash
# Test connection
psql -U postgres -d smart_attendance -c "SELECT 1;"

# Should return: (1 row)
```

### Issue: "Migration failed"

**Solution:**
```bash
# Drop all tables and start fresh
npm run migrate
npm run seed
```

### Issue: CORS errors in browser console

**Solution:** Make sure both servers are running:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

---

## Production Deployment

### Backend (Node.js)

1. Set environment variables:
   ```
   NODE_ENV=production
   JWT_SECRET=strong_random_key_here
   DB_HOST=production_db_host
   DB_NAME=smart_attendance
   DB_USER=production_user
   DB_PASSWORD=strong_password
   ```

2. Install dependencies:
   ```bash
   npm install --production
   ```

3. Run migrations:
   ```bash
   npm run migrate
   ```

4. Start server:
   ```bash
   npm start
   ```

### Frontend (React + Vite)

1. Build the project:
   ```bash
   npm run build
   ```

2. This creates a `dist/` folder

3. Deploy `dist/` folder to your web server (Netlify, Vercel, Apache, Nginx, etc.)

4. Configure API endpoint in frontend to point to production backend

---

## Project Structure Summary

```
Smart attendence/
├── backend/                    # Express.js server
│   ├── config/database.js      # PostgreSQL connection
│   ├── middleware/auth.js      # JWT & authorization
│   ├── routes/                 # API endpoints
│   ├── scripts/                # migrate.js, seed.js
│   ├── utils/auth.js           # Auth utilities
│   ├── server.js               # Main server file
│   └── package.json
│
├── frontend/                   # React + Vite
│   ├── src/pages/              # Page components
│   ├── src/components/         # Reusable components
│   ├── src/utils/api.js        # API client
│   ├── src/index.css           # Global styles
│   ├── tailwind.config.js      # Tailwind config
│   └── package.json
│
├── README.md                   # Main documentation
├── API_DOCUMENTATION.md        # API reference
└── sample_students.csv         # Sample data for upload
```

---

## Quick Reference: Important URLs

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **Health Check:** http://localhost:5000/health
- **API Base:** http://localhost:5000/api

---

## Password Hints

**Note:** Passwords are intentionally simple for demo purposes.

- **Teacher Password:** Your first name in UPPERCASE (e.g., NARASHIMA)
- **Student Password:** Your roll number in UPPERCASE (e.g., 242P1A0501)

In production, implement:
- Forced password change on first login
- Stronger password policy
- Optional two-factor authentication

---

## Next Steps

1. ✅ Install and run the application
2. 📚 Read API_DOCUMENTATION.md for API details
3. 🎨 Customize colors in tailwind.config.js
4. 🔐 Change JWT_SECRET in production
5. 📱 Test all features (attendance, messages, etc.)
6. 🚀 Deploy to your server

---

## Support & Issues

If you encounter issues:

1. Check both servers are running
   ```bash
   # Terminal 1: Backend running
   # Terminal 2: Frontend running
   ```

2. Check PostgreSQL is running
   ```bash
   # Windows Services: PostgreSQL should be running
   ```

3. Check .env file has correct database credentials

4. Clear browser cache and local storage

5. Check browser console (F12) for errors

---

## Performance Tips

- Use Chrome DevTools for profiling
- Check Network tab for API calls
- Monitor database queries
- Enable query logging in PostgreSQL for debugging

Enjoy using Smart Attendance System! 🎓
