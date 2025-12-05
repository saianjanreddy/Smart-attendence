# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### Login
**POST** `/auth/login`

Request:
```json
{
  "role": "student|teacher",
  "email": "user@cbit.edu.in",
  "password": "PASSWORD"
}
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@cbit.edu.in",
    "role": "student|teacher",
    "name": "User Name",
    "roll_number": "242P1A0501" // for students only
  }
}
```

Error Responses:
- `400` - Invalid email/password format
- `401` - Invalid credentials
- `429` - Too many login attempts

---

## Teacher Endpoints

### Get All Students
**GET** `/teacher/students`

Authorization: Bearer (teacher only)

Response:
```json
[
  {
    "id": 1,
    "roll_number": "242P1A0501",
    "name": "Student Name",
    "batch": "2024",
    "email": "242P1A0501@cbit.edu.in"
  }
]
```

### Upload Students (CSV)
**POST** `/teacher/upload-students`

Authorization: Bearer (teacher only)

Request:
- Form data with file field: `file` (CSV)

CSV Format:
```
roll_number,name,email
242P1A0501,Student One,242P1A0501@cbit.edu.in
242P1A0502,Student Two,242P1A0502@cbit.edu.in
```

Response:
```json
{
  "message": "10 students uploaded successfully",
  "uploaded": 10,
  "errors": null
}
```

### Create Timetable Entry
**POST** `/teacher/timetable`

Authorization: Bearer (teacher only)

Request:
```json
{
  "class_id": 1,
  "week_day": "Monday",
  "start_time": "09:00:00",
  "end_time": "10:30:00",
  "subject": "Data Structures"
}
```

Response:
```json
{
  "id": 1,
  "class_id": 1,
  "uploaded_by": 1,
  "week_day": "Monday",
  "start_time": "09:00:00",
  "end_time": "10:30:00",
  "subject": "Data Structures",
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get Class Attendance Analytics
**GET** `/teacher/analytics/class/:class_id?month=YYYY-MM`

Authorization: Bearer (teacher only)

Query Parameters:
- `month` (optional): Filter by month (YYYY-MM format)

Response:
```json
[
  {
    "id": 1,
    "roll_number": "242P1A0501",
    "name": "Student One",
    "total_days": 20,
    "present_days": 18,
    "absent_days": 2,
    "late_days": 0,
    "attendance_percentage": "90.00"
  }
]
```

---

## Student Endpoints

### Get Student Timetable
**GET** `/student/timetable`

Authorization: Bearer (student only)

Response:
```json
[
  {
    "id": 1,
    "class_id": 1,
    "week_day": "Monday",
    "start_time": "09:00:00",
    "end_time": "10:30:00",
    "subject": "Data Structures"
  }
]
```

### Get Student Attendance
**GET** `/student/attendance?month=YYYY-MM`

Authorization: Bearer (student only)

Query Parameters:
- `month` (optional): Filter by month

Response:
```json
{
  "records": [
    {
      "id": 1,
      "student_id": 1,
      "class_id": 1,
      "date": "2024-01-15",
      "status": "present|absent|late",
      "marked_by": 1,
      "remarks": null,
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "statistics": {
    "total_days": 20,
    "present_days": 18,
    "absent_days": 2,
    "late_days": 0,
    "attendance_percentage": "90.00"
  }
}
```

---

## Attendance Endpoints

### Mark Single Attendance
**POST** `/attendance/mark`

Authorization: Bearer (teacher only)

Request:
```json
{
  "student_id": 1,
  "class_id": 1,
  "date": "2024-01-15",
  "status": "present|absent|late",
  "remarks": "Optional remarks"
}
```

Response:
```json
{
  "id": 1,
  "student_id": 1,
  "class_id": 1,
  "date": "2024-01-15",
  "status": "present",
  "marked_by": 1,
  "remarks": null
}
```

### Mark Bulk Attendance
**POST** `/attendance/mark-bulk`

Authorization: Bearer (teacher only)

Request:
```json
{
  "class_id": 1,
  "date": "2024-01-15",
  "attendance_data": [
    { "student_id": 1, "status": "present" },
    { "student_id": 2, "status": "absent" },
    { "student_id": 3, "status": "late" }
  ]
}
```

Response:
```json
{
  "message": "3 attendance records updated",
  "records": [...]
}
```

### Update Attendance Record
**PUT** `/attendance/:record_id`

Authorization: Bearer (teacher only)

Request:
```json
{
  "status": "present|absent|late",
  "remarks": "Updated remarks"
}
```

Response:
```json
{
  "id": 1,
  "student_id": 1,
  "status": "absent",
  "remarks": "Updated remarks"
}
```

### Get Class Attendance
**GET** `/attendance/class/:class_id?month=YYYY-MM`

Authorization: Bearer (teacher only)

Response: Array of attendance records

---

## Message Endpoints

### Send Message
**POST** `/messages/send`

Authorization: Bearer (teacher only)

Request:
```json
{
  "subject": "Welcome to Class",
  "body": "Welcome message content",
  "to_student_id": 1,  // null if broadcast
  "is_broadcast": false
}
```

For broadcast (send to all students), set `is_broadcast: true` and leave `to_student_id` null.

Response:
```json
{
  "id": 1,
  "from_teacher_id": 1,
  "to_student_id": 1,
  "subject": "Welcome to Class",
  "body": "Welcome message content",
  "is_broadcast": false,
  "created_at": "2024-01-15T10:30:00Z"
}
```

### Get Messages (Student)
**GET** `/messages/me`

Authorization: Bearer (student only)

Response:
```json
[
  {
    "id": 1,
    "from_teacher_id": 1,
    "teacher_name": "NARASHIMA",
    "subject": "Welcome",
    "body": "Welcome to class",
    "is_broadcast": true,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

### Get Sent Messages (Teacher)
**GET** `/messages/sent`

Authorization: Bearer (teacher only)

Response:
```json
[
  {
    "id": 1,
    "from_teacher_id": 1,
    "subject": "Welcome",
    "body": "Welcome message",
    "is_broadcast": true,
    "recipient_name": "All Students",
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

---

## Profile Endpoints

### Get Current User Profile
**GET** `/profile/me`

Authorization: Bearer

Response (Teacher):
```json
{
  "id": 1,
  "email": "NARASHIMA@cbit.edu.in",
  "role": "teacher",
  "details": {
    "id": 1,
    "user_id": 1,
    "name": "NARASHIMA",
    "contact": "9876543210",
    "department": "CSE",
    "profile_photo_url": null
  }
}
```

### Update Profile
**PUT** `/profile/me`

Authorization: Bearer

Request (Teacher):
```json
{
  "name": "New Name",
  "contact": "9999999999",
  "department": "CSE"
}
```

Request (Student):
```json
{
  "name": "New Student Name"
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "error": "Error message describing what went wrong"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (role/permission denied)
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

---

## Rate Limiting

Login endpoint has rate limiting:
- 5 attempts per 15 minutes per IP

---

## Notes

- All dates should be in `YYYY-MM-DD` format
- All times should be in `HH:MM:SS` format
- Months should be in `YYYY-MM` format
- Tokens expire after 24 hours
- All responses include timestamps in ISO 8601 format
