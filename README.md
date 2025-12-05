# Smart Student Attendance System

A comprehensive web application for managing student attendance with role-based authentication. Teachers can manage students, mark attendance, and send messages. Students can view their attendance records and receive messages.

## Features

✅ Role-based authentication (Student/Teacher)
✅ Teacher dashboard with attendance management
✅ Student dashboard with attendance statistics
✅ CSV student upload
✅ Real-time attendance marking
✅ Messaging system (broadcast & individual)
✅ Timetable management
✅ Attendance analytics with charts
✅ Smooth animations and responsive UI

## Tech Stack

**Backend:**
- Node.js + Express
- PostgreSQL
- JWT Authentication
- bcryptjs for password hashing

**Frontend:**
- React 18 + Vite
- React Router v6
- Tailwind CSS
- Recharts for data visualization

## Prerequisites

- Node.js 16+
- PostgreSQL 12+
- npm or yarn

## Setup Instructions

### 1. Database Setup

Create a PostgreSQL database:
```bash
createdb smart_attendance
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_USER=postgres
# DB_PASSWORD=your_password
# DB_NAME=smart_attendance

# Create tables (migrations)
npm run migrate

# Seed database with sample data
npm run seed

# Start server (runs on port 5000)
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server (runs on port 3000)
npm run dev
```

The app will be available at http://localhost:3000

## Sample Credentials

**Teachers:**
- Email: `NARASHIMA@cbit.edu.in` / Password: `NARASHIMA`
- Email: `RAMIREDDY@cbit.edu.in` / Password: `RAMIREDDY`
- Email: `PAVANI@cbit.edu.in` / Password: `PAVANI`

**Students:**
- Email: `242P1A0501@cbit.edu.in` / Password: `242P1A0501`
- Email: `242P1A0502@cbit.edu.in` / Password: `242P1A0502`
- ... up to 242P1A0560

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login (student/teacher)
- `POST /api/auth/logout` - Logout

### Teacher
- `GET /api/teacher/students` - Get all students
- `POST /api/teacher/upload-students` - Upload CSV
- `POST /api/teacher/timetable` - Create timetable
- `GET /api/teacher/analytics/class/:class_id` - Get attendance analytics

### Student
- `GET /api/student/timetable` - Get timetable
- `GET /api/student/attendance` - Get attendance records

### Attendance
- `POST /api/attendance/mark` - Mark single attendance
- `POST /api/attendance/mark-bulk` - Mark bulk attendance
- `PUT /api/attendance/:record_id` - Update attendance record
- `GET /api/attendance/class/:class_id` - Get class attendance

### Messages
- `POST /api/messages/send` - Send message
- `GET /api/messages/me` - Get received messages (student)
- `GET /api/messages/sent` - Get sent messages (teacher)

### Profile
- `GET /api/profile/me` - Get user profile
- `PUT /api/profile/me` - Update profile

## Project Structure

```
smart-attendance/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── teacher.js
│   │   ├── student.js
│   │   ├── attendance.js
│   │   ├── messages.js
│   │   └── profile.js
│   ├── scripts/
│   │   ├── migrate.js
│   │   └── seed.js
│   ├── utils/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── RoleSelect.jsx
    │   │   ├── TeacherDashboard.jsx
    │   │   └── StudentDashboard.jsx
    │   ├── components/
    │   │   └── Toast.jsx
    │   ├── hooks/
    │   │   └── useToast.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## Features Details

### Authentication
- Email format validation (TEACHERNAME@cbit.edu.in, 242P1A0501@cbit.edu.in)
- Password format validation (uppercase only)
- Secure password hashing with bcryptjs
- JWT token-based sessions
- Rate limiting on login

### Teacher Dashboard
- **Students**: View, upload (CSV) student list
- **Attendance**: Mark daily, edit past records, bulk operations
- **Analytics**: View class attendance percentage and charts
- **Messages**: Send broadcasts or individual messages
- **Profile**: Update personal information

### Student Dashboard
- **Attendance**: View monthly statistics, daily records, charts
- **Timetable**: View weekly schedule
- **Messages**: Receive broadcasts and individual messages
- **Profile**: View and update personal information

## Security Features

- Server-side validation for all inputs
- Passwords stored as bcrypt hashes
- JWT authentication with 24-hour expiry
- Role-based authorization checks
- CORS enabled
- Rate limiting on authentication endpoints
- CSV sanitization

## Development

### Running Tests (Optional)
```bash
cd backend
npm test
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
# Output: dist/
```

Backend: Deploy with environment variables set

## Troubleshooting

### Backend Connection Issues
- Ensure PostgreSQL is running
- Check .env database credentials
- Verify DB_HOST and DB_PORT

### Frontend API Errors
- Check if backend is running on port 5000
- Verify CORS settings in backend/server.js
- Check browser console for detailed errors

### Authentication Fails
- Verify email format: TEACHERNAME@cbit.edu.in or 242P1A0501@cbit.edu.in
- Verify password: UPPERCASE only
- Ensure DB is seeded with sample data

## Future Enhancements

- Password reset functionality
- Student batches and multiple classes
- Parent notifications
- Bulk attendance imports
- Attendance reports (PDF/Excel)
- Audit logs
- Two-factor authentication
- Mobile app

## License

MIT

## Support

For issues and questions, please create an issue in the repository.
