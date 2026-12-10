import bcryptjs from 'bcryptjs';

// Simple in-memory database
const users = [];
const teachers = [];
const students = [];
const classes = [];
const timetables = [];
const attendanceRecords = [];
const messages = [];

let initialized = false;

// Initialize data once
export async function initializeSimpleDB() {
  if (initialized) return;
  
  try {
    console.log('🔄 Initializing simple in-memory database...');
    
    // Hash passwords
    const hash = (text) => bcryptjs.hashSync(text, 10);
    
    // Add teachers
    teachers.push(
      { id: 1, user_id: 1, name: 'NARASHIMA', contact: '9999999991', department: 'CSE' },
      { id: 2, user_id: 2, name: 'RAMIREDDY', contact: '9999999992', department: 'CSE' },
      { id: 3, user_id: 3, name: 'PAVANI', contact: '9999999993', department: 'CSE' }
    );
    
    users.push(
      { id: 1, email: 'NARASHIMA@cbit.edu.in', role: 'teacher', password_hash: hash('NARASHIMA') },
      { id: 2, email: 'RAMIREDDY@cbit.edu.in', role: 'teacher', password_hash: hash('RAMIREDDY') },
      { id: 3, email: 'PAVANI@cbit.edu.in', role: 'teacher', password_hash: hash('PAVANI') }
    );
    
    // Add class
    classes.push(
      { id: 1, name: 'CSE-A', teacher_id: 1, semester: 1, section: 'A' }
    );
    
    // Add 60 students
    let userId = 4;
    for (let i = 1; i <= 60; i++) {
      // Generate roll number in format: 242P1A0501 (4 digits after A)
      const rollNumSuffix = String(500 + i).padStart(4, '0');
      const rollNum = `242P1A${rollNumSuffix}`;
      const email = `${rollNum}@cbit.edu.in`;
      
      users.push({
        id: userId,
        email: email,
        role: 'student',
        password_hash: bcryptjs.hashSync(rollNum, 10)
      });
      
      students.push({
        id: i,
        user_id: userId,
        roll_number: rollNum,
        name: `Student ${i}`,
        class_id: 1,
        batch: '2024'
      });
      
      userId++;
    }
    
    // Add timetable
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Programming', 'Database'];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    for (let day = 0; day < days.length; day++) {
      timetables.push({
        id: day + 1,
        class_id: 1,
        uploaded_by: 1,
        week_day: days[day],
        start_time: '09:00',
        end_time: '10:00',
        subject: subjects[day]
      });
    }
    
    // Add attendance
    const today = new Date();
    for (let i = 1; i <= 60; i++) {
      for (let d = 0; d < 5; d++) {
        const date = new Date(today);
        date.setDate(date.getDate() - d);
        attendanceRecords.push({
          id: (i * 5) + d,
          student_id: i,
          class_id: 1,
          date: date.toISOString().split('T')[0],
          status: Math.random() > 0.1 ? 'present' : 'absent',
          marked_by: 1
        });
      }
    }
    
    initialized = true;
    console.log('✅ Database initialized with mock data');
  } catch (err) {
    console.error('❌ Error initializing database:', err);
    throw err;
  }
}

// Query function that mimics pg pool
export async function query(sql, params = []) {
  if (!initialized) {
    await initializeSimpleDB();
  }
  
  const sqlUpper = sql.toUpperCase();
  
  try {
    // GET ALL USERS (no WHERE clause)
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM USERS') && !sqlUpper.includes('WHERE')) {
      console.log(`✅ Debug: Returning all users (count: ${users.length})`);
      return {
        rows: users,
        rowCount: users.length
      };
    }

    // USER LOOKUP: supports login and debug/profile queries
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM USERS') && sqlUpper.includes('WHERE')) {
      let user;
      if (sqlUpper.includes('EMAIL = $1')) {
        const email = params[0];
        const role = params[1];
        user = users.find(u =>
          u.email.toLowerCase() === String(email).toLowerCase()
          && (!role || u.role === role)
        );
      } else if (sqlUpper.includes('ID = $1')) {
        user = users.find(u => u.id === Number(params[0]));
      }
      return { rows: user ? [user] : [], rowCount: user ? 1 : 0 };
    }

    // INSERT USER
    if (sqlUpper.includes('INSERT INTO USERS')) {
      const newUser = {
        id: users.length + 1,
        email: String(params[0]).toUpperCase(),
        role: params[1],
        password_hash: params[2]
      };
      users.push(newUser);
      return { rows: [newUser], rowCount: 1 };
    }
    
    // GET TEACHER: SELECT t.id, t.name, t.department FROM teachers WHERE user_id = $1
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM TEACHERS') && sqlUpper.includes('WHERE')) {
      const userId = params[0];
      const teacher = teachers.find(t => t.user_id === userId);
      return {
        rows: teacher ? [teacher] : [],
        rowCount: teacher ? 1 : 0
      };
    }
    
    // GET STUDENT: SELECT s.id, s.roll_number, s.name FROM students WHERE user_id = $1
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM STUDENTS') && sqlUpper.includes('WHERE')) {
      const userId = params[0];
      const student = students.find(s => s.user_id === userId);
      return {
        rows: student ? [student] : [],
        rowCount: student ? 1 : 0
      };
    }
    
    // CLASS ATTENDANCE ANALYTICS
    if (sqlUpper.includes('ATTENDANCE_PERCENTAGE') && sqlUpper.includes('FROM STUDENTS')) {
      const classId = Number(params[0]);
      const month = typeof params[1] === 'string' ? params[1] : null;
      const rows = students
        .filter(student => student.class_id === classId)
        .map(student => {
          let records = attendanceRecords.filter(record =>
            record.student_id === student.id && record.class_id === classId
          );
          if (month) records = records.filter(record => record.date.startsWith(month));
          const totalDays = records.length;
          const presentDays = records.filter(record => record.status === 'present').length;
          const absentDays = records.filter(record => record.status === 'absent').length;
          const lateDays = records.filter(record => record.status === 'late').length;
          return {
            id: student.id,
            roll_number: student.roll_number,
            name: student.name,
            total_days: totalDays,
            present_days: presentDays,
            absent_days: absentDays,
            late_days: lateDays,
            attendance_percentage: totalDays > 0
              ? (presentDays * 100 / totalDays).toFixed(2)
              : '0.00'
          };
        });
      return { rows, rowCount: rows.length };
    }

    // GET ALL STUDENTS
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM STUDENTS') && !sqlUpper.includes('WHERE')) {
      return {
        rows: students.map(student => {
          const user = users.find(u => u.id === student.user_id);
          return { ...student, email: user?.email };
        }),
        rowCount: students.length
      };
    }

    // INSERT STUDENT
    if (sqlUpper.includes('INSERT INTO STUDENTS')) {
      const newStudent = {
        id: students.length + 1,
        user_id: params[0],
        roll_number: params[1],
        name: params[2],
        batch: params[3] || '2024'
      };
      students.push(newStudent);
      return { rows: [newStudent], rowCount: 1 };
    }

    // UPDATE TEACHER
    if (sqlUpper.includes('UPDATE TEACHERS')) {
      const teacher = teachers.find(t => t.user_id === Number(params[params.length - 1]));
      if (!teacher) return { rows: [], rowCount: 0 };
      if (params[0] != null) teacher.name = params[0];
      if (params[1] != null) teacher.contact = params[1];
      if (params[2] != null) teacher.department = params[2];
      if (params[3] != null) teacher.profile_photo_url = params[3];
      return { rows: [teacher], rowCount: 1 };
    }

    // UPDATE STUDENT
    if (sqlUpper.includes('UPDATE STUDENTS')) {
      const student = students.find(s => s.user_id === Number(params[params.length - 1]));
      if (!student) return { rows: [], rowCount: 0 };
      if (sqlUpper.includes('COALESCE($1')) student.name = params[0] || student.name;
      return { rows: [student], rowCount: 1 };
    }
    
    // GET TIMETABLE
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM TIMETABLES')) {
      let rows = timetables;
      if (sqlUpper.includes('WHERE') && params[0] != null) {
        const student = students.find(s => s.user_id === Number(params[0]));
        if (student) rows = timetables.filter(t => t.class_id === student.class_id);
      }
      return { rows, rowCount: rows.length };
    }

    // INSERT TIMETABLE
    if (sqlUpper.includes('INSERT INTO TIMETABLES')) {
      const newTimetable = {
        id: timetables.length + 1,
        class_id: Number(params[0]),
        uploaded_by: params[1],
        week_day: params[2],
        start_time: params[3],
        end_time: params[4],
        subject: params[5]
      };
      timetables.push(newTimetable);
      return { rows: [newTimetable], rowCount: 1 };
    }
    
    // GET ATTENDANCE
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM ATTENDANCE_RECORDS')) {
      let rows = attendanceRecords;
      if (sqlUpper.includes('WHERE') && params[0] != null) {
        if (sqlUpper.includes('AR.CLASS_ID')) {
          rows = attendanceRecords.filter(r => r.class_id === Number(params[0]));
        } else if (sqlUpper.includes('AR.STUDENT_ID')) {
          rows = attendanceRecords.filter(r => r.student_id === Number(params[0]));
        } else if (sqlUpper.includes('S.USER_ID')) {
          const student = students.find(s => s.user_id === Number(params[0]));
          if (student) rows = attendanceRecords.filter(r => r.student_id === student.id);
        } else if (sqlUpper.includes('ID = $1')) {
          rows = attendanceRecords.filter(r => r.id === Number(params[0]));
        }
      }
      if (params[1] && typeof params[1] === 'string' && /^\d{4}-\d{2}$/.test(params[1])) {
        rows = rows.filter(r => r.date.startsWith(params[1]));
      }
      return { rows, rowCount: rows.length };
    }
    
    // GET MESSAGES
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM MESSAGES')) {
      return {
        rows: messages,
        rowCount: messages.length
      };
    }
    
    // UPDATE LAST LOGIN
    if (sqlUpper.includes('UPDATE') && sqlUpper.includes('LAST_LOGIN')) {
      return { rows: [], rowCount: 1 };
    }
    
    // UPDATE ATTENDANCE
    if (sqlUpper.includes('UPDATE') && sqlUpper.includes('ATTENDANCE')) {
      let recordId;
      let status;
      if (sqlUpper.includes('WHERE ID = $3')) {
        status = params[0];
        recordId = Number(params[2]);
      } else {
        recordId = Number(params[0]);
        status = params[1];
      }
      const record = attendanceRecords.find(r => r.id === recordId);
      if (record) {
        record.status = status;
        if (params[1] && sqlUpper.includes('REMARKS')) record.remarks = params[1];
        return { rows: [record], rowCount: 1 };
      }
      return { rows: [], rowCount: 0 };
    }
    
    // INSERT ATTENDANCE
    if (sqlUpper.includes('INSERT') && sqlUpper.includes('ATTENDANCE_RECORDS')) {
      const studentId = Number(params[0]);
      const classId = Number(params[1]);
      const date = params[2];
      const status = params[3];
      const markedBy = params[4];
      const existing = attendanceRecords.find(r =>
        r.student_id === studentId && r.class_id === classId && r.date === date
      );
      if (existing) {
        existing.status = status;
        existing.marked_by = markedBy;
        return { rows: [existing], rowCount: 1 };
      }
      const newRecord = {
        id: attendanceRecords.length + 1,
        student_id: studentId,
        class_id: classId,
        date,
        status,
        marked_by: markedBy
      };
      attendanceRecords.push(newRecord);
      return { rows: [newRecord], rowCount: 1 };
    }
    
    // INSERT MESSAGE
    if (sqlUpper.includes('INSERT') && sqlUpper.includes('MESSAGES')) {
      const newMessage = {
        id: messages.length + 1,
        from_teacher_id: params[0],
        to_student_id: params[1] || null,
        subject: params[2],
        body: params[3],
        is_broadcast: params[4] || false
      };
      messages.push(newMessage);
      return { rows: [newMessage], rowCount: 1 };
    }
    
    // Default
    return { rows: [], rowCount: 0 };
  } catch (err) {
    console.error('Query error:', err, 'SQL:', sql);
    throw err;
  }
}

export default { query, initializeSimpleDB };
