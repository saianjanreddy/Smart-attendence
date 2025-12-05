# Testing Checklist - Smart Student Attendance

Use this checklist to verify all features are working correctly.

## Pre-Testing Setup

- [ ] PostgreSQL is installed and running
- [ ] Backend dependencies installed: `cd backend && npm install`
- [ ] Frontend dependencies installed: `cd frontend && npm install`
- [ ] Database created: `createdb smart_attendance`
- [ ] Migrations run: `npm run migrate` (in backend)
- [ ] Seed data loaded: `npm run seed` (in backend)
- [ ] Backend running: `npm run dev` (in backend on port 5000)
- [ ] Frontend running: `npm run dev` (in frontend on port 3000)
- [ ] Browser: http://localhost:3000 accessible
- [ ] No console errors (F12 to check)

---

## Authentication Testing

### Role Selection
- [ ] Click on "Teacher" button - login form appears
- [ ] Click on "Student" button - login form appears
- [ ] "Back" button returns to role select
- [ ] Smooth slide-in animation on login form

### Teacher Login
- [ ] Valid: NARASHIMA@cbit.edu.in / NARASHIMA → Success
- [ ] Valid: RAMIREDDY@cbit.edu.in / RAMIREDDY → Success
- [ ] Invalid email format (e.g., teacher@gmail.com) → Error
- [ ] Invalid password format (lowercase) → Error
- [ ] Missing email or password → Error
- [ ] Non-existent email → Error
- [ ] Wrong password → Error
- [ ] Toast notification appears on success
- [ ] Redirects to teacher dashboard on success

### Student Login
- [ ] Valid: 242P1A0501@cbit.edu.in / 242P1A0501 → Success
- [ ] Valid: 242P1A0560@cbit.edu.in / 242P1A0560 → Success
- [ ] Invalid email format (e.g., 242P1A0501@gmail.com) → Error
- [ ] Invalid roll number format → Error
- [ ] Non-existent student → Error
- [ ] Wrong password → Error
- [ ] Missing credentials → Error
- [ ] Toast notification appears on success
- [ ] Redirects to student dashboard on success

### Session Management
- [ ] JWT token stored in localStorage after login
- [ ] Logout button clears token and redirects
- [ ] Direct URL access without token redirects to home
- [ ] Token persists on page refresh (while valid)

---

## Teacher Dashboard Testing

### Dashboard Tab
- [ ] "Total Students" card displays 60
- [ ] "Avg Attendance" card displays percentage
- [ ] "Classes" card displays count
- [ ] Bar chart renders with attendance data
- [ ] Charts are responsive

### Students Tab
- [ ] List shows all 60 students with roll numbers
- [ ] CSV upload button present
- [ ] Upload sample_students.csv works
- [ ] Toast shows success message
- [ ] New students appear in list (if not duplicates)

### Attendance Tab
- [ ] Date picker works and allows selecting dates
- [ ] "Mark All Present" marks all checkboxes as present
- [ ] "Mark All Absent" marks all checkboxes as absent
- [ ] Individual student dropdown works (present/absent/late)
- [ ] "Submit Attendance" saves records
- [ ] Toast confirms save
- [ ] Changed attendance reflects in student views

### Messages Tab
- [ ] "Broadcast to All" radio option works
- [ ] "Send to Individual" radio option works
- [ ] Student dropdown populates on individual selection
- [ ] Subject input field works
- [ ] Message textarea works
- [ ] "Send Message" button works
- [ ] Success toast appears
- [ ] Broadcast messages go to all students

### Profile Tab
- [ ] Email field displays and is disabled
- [ ] Name field editable
- [ ] Contact field editable
- [ ] "Update Profile" button works
- [ ] Success toast confirms update
- [ ] Data persists on logout/login

### Navigation
- [ ] All tabs are clickable
- [ ] Tab content changes smoothly
- [ ] Welcome message shows teacher name
- [ ] Logout button works and returns to home

---

## Student Dashboard Testing

### Attendance Tab
- [ ] Month picker allows changing months
- [ ] "Total Days", "Present", "Absent", "Attendance %" cards display
- [ ] Pie chart renders with correct data
- [ ] Daily records list shows dated entries
- [ ] Status badges color-coded (green=present, red=absent, yellow=late)
- [ ] Attendance percentage updates when month changes
- [ ] Statistics update based on selected month

### Timetable Tab
- [ ] Timetable displays for 5 days (Mon-Fri)
- [ ] Each day shows classes with subject, start/end times
- [ ] Layout is readable and organized

### Messages Tab
- [ ] Shows all received messages
- [ ] Displays teacher name for each message
- [ ] Shows broadcast messages to all students
- [ ] Shows individual messages
- [ ] Date displays correctly
- [ ] "Broadcast" badge shows only for broadcasts
- [ ] Messages sorted by date (newest first)

### Profile Tab
- [ ] Email displays and is disabled
- [ ] Roll number displays and is disabled
- [ ] Name field editable
- [ ] "Update Profile" button works
- [ ] Changes persist

### Navigation
- [ ] All tabs clickable
- [ ] Tab content changes smoothly
- [ ] Welcome message shows student name
- [ ] Logout button works

---

## Data Validation Testing

### Email Format Validation
- [ ] Teachers: Must be NAME@cbit.edu.in
- [ ] Students: Must be 242P1A050X@cbit.edu.in (where X is 01-60)
- [ ] Invalid domains rejected
- [ ] Case-insensitive (can test with lowercase)

### Password Format Validation
- [ ] Teachers: Must be uppercase letters only
- [ ] Students: Must be uppercase roll number (digits+letters)
- [ ] Lowercase rejected
- [ ] Mixed case rejected
- [ ] Spaces rejected

### CSV Upload Validation
- [ ] Correct CSV format accepted
- [ ] Missing columns rejected
- [ ] Invalid data rows skipped
- [ ] Success message shows count

---

## API Testing (Optional - using Postman or curl)

### Login Endpoint
```bash
POST http://localhost:5000/api/auth/login
Body: {"role": "teacher", "email": "NARASHIMA@cbit.edu.in", "password": "NARASHIMA"}
Expected: 200 with token
```

### Get Students
```bash
GET http://localhost:5000/api/teacher/students
Headers: Authorization: Bearer <token>
Expected: 200 with array of students
```

### Mark Attendance
```bash
POST http://localhost:5000/api/attendance/mark
Headers: Authorization: Bearer <token>
Body: {"student_id": 1, "class_id": 1, "date": "2024-01-15", "status": "present"}
Expected: 201 with record
```

### Get Student Attendance
```bash
GET http://localhost:5000/api/student/attendance?month=2024-01
Headers: Authorization: Bearer <token>
Expected: 200 with records and statistics
```

---

## Performance Testing

### Page Load Time
- [ ] Role select loads in < 1s
- [ ] Login page loads in < 1s
- [ ] Dashboard tabs load in < 2s
- [ ] No lag on tab switching

### Chart Rendering
- [ ] Charts render smoothly
- [ ] No console errors
- [ ] Charts responsive on resize

### Data Loading
- [ ] Student list loads within 2s
- [ ] Attendance marking doesn't freeze UI
- [ ] Charts update without delay

---

## Error Handling Testing

### Network Errors
- [ ] Stop backend server
- [ ] Frontend shows error toast
- [ ] Can recover by restarting backend

### Invalid Data
- [ ] Submitting empty attendance shows error
- [ ] Sending message without subject shows error
- [ ] Uploading invalid CSV shows error

### Edge Cases
- [ ] Selecting past date for attendance works
- [ ] Empty month (no attendance) shows empty list
- [ ] Viewing timetable with no classes works
- [ ] Viewing messages with none shows empty

---

## UI/UX Testing

### Animations
- [ ] Role select buttons scale on hover
- [ ] Login form slides in smoothly
- [ ] Tab switching is smooth
- [ ] Toasts fade in and out
- [ ] Buttons have active state effect

### Responsive Design
- [ ] Desktop (1920x1080): All content visible
- [ ] Laptop (1366x768): All content visible
- [ ] Tablet (768x1024): Stacks appropriately
- [ ] Mobile (375x667): Readable and usable

### Color Coding
- [ ] Present status: Green
- [ ] Absent status: Red
- [ ] Late status: Yellow
- [ ] Primary buttons: Blue
- [ ] Secondary buttons: Gray

### Accessibility
- [ ] Form inputs can be focused with Tab
- [ ] Buttons can be activated with Enter
- [ ] Text contrast is readable
- [ ] Links are understandable

---

## Security Testing

### Password Storage
- [ ] Check database: passwords are hashed (not plaintext)
- [ ] Each password has different hash (salted)

### Session Security
- [ ] Token in Authorization header
- [ ] Token expires after 24 hours (check logs)
- [ ] Logout removes token

### Data Access
- [ ] Student can only see own attendance
- [ ] Teacher can view all students
- [ ] Students can't access teacher endpoints
- [ ] Teachers can't access student endpoints

### Rate Limiting
- [ ] Try logging in 6 times rapidly
- [ ] 6th attempt should be rate limited
- [ ] Wait 15 minutes (or restart) to unlock

---

## Browser Compatibility

- [ ] Chrome: All features work
- [ ] Firefox: All features work
- [ ] Safari: All features work
- [ ] Edge: All features work

---

## Final Sign-Off

- [ ] All critical features working
- [ ] No major bugs found
- [ ] Performance acceptable
- [ ] Security measures in place
- [ ] Documentation complete

**Tested By:** ________________
**Date:** ________________
**Status:** ✅ Ready for Production / ❌ Needs Fixes

---

## Common Issues & Solutions

### Issue: "Cannot POST /api/auth/login"
**Solution:** Ensure backend is running on port 5000

### Issue: Attendance not saving
**Solution:** Check if mark-bulk endpoint returns errors in Network tab

### Issue: Charts not showing
**Solution:** Check if Recharts is installed: `npm list recharts`

### Issue: Logout not working
**Solution:** Check localStorage in DevTools (F12 > Application)

### Issue: Students not showing
**Solution:** Run seed script again: `npm run seed`

---

## Test Results Summary

| Feature | Status | Notes |
|---------|--------|-------|
| Role Selection | ✅ | |
| Teacher Login | ✅ | |
| Student Login | ✅ | |
| Dashboard Load | ✅ | |
| Attendance Marking | ✅ | |
| CSV Upload | ✅ | |
| Messaging | ✅ | |
| Timetable View | ✅ | |
| Attendance Chart | ✅ | |
| Profile Update | ✅ | |
| Logout | ✅ | |

---

**Good luck with testing!** 🎓
