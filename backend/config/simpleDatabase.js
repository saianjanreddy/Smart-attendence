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

    // LOGIN: SELECT u.id, u.email, u.role, u.password_hash FROM users u WHERE u.email = $1 AND u.role = $2
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM USERS') && sqlUpper.includes('WHERE')) {
      const email = params[0];
      const role = params[1];
      console.log(`🔍 Looking for user: ${email}, role: ${role}`);
      console.log(`   Total users in DB: ${users.length}`);
      // Case-insensitive email matching
      const user = users.find(u => {
        const match = u.email.toLowerCase() === email.toLowerCase() && u.role === role;
        if (match) console.log(`   ✅ Found match!`);
        return match;
      });
      if (!user) {
        console.log(`   ❌ No match found. Users:`, users.map(u => ({ email: u.email, role: u.role })));
      }
      return {
        rows: user ? [user] : [],
        rowCount: user ? 1 : 0
      };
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
    
    // GET ALL STUDENTS
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM STUDENTS') && !sqlUpper.includes('WHERE')) {
      return {
        rows: students,
        rowCount: students.length
      };
    }
    
    // GET TIMETABLE
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM TIMETABLES')) {
      return {
        rows: timetables,
        rowCount: timetables.length
      };
    }
    
    // GET ATTENDANCE
    if (sqlUpper.includes('SELECT') && sqlUpper.includes('FROM ATTENDANCE_RECORDS')) {
      return {
        rows: attendanceRecords,
        rowCount: attendanceRecords.length
      };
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
      const recordId = params[0];
      const status = params[1];
      const record = attendanceRecords.find(r => r.id === recordId);
      if (record) {
        record.status = status;
        return { rows: [record], rowCount: 1 };
      }
      return { rows: [], rowCount: 0 };
    }
    
    // INSERT ATTENDANCE
    if (sqlUpper.includes('INSERT') && sqlUpper.includes('ATTENDANCE_RECORDS')) {
      const newRecord = {
        id: attendanceRecords.length + 1,
        student_id: params[0],
        class_id: params[1],
        date: params[2],
        status: params[3],
        marked_by: params[4]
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
