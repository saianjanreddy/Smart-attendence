import bcryptjs from 'bcryptjs';

// In-memory mock database for testing without PostgreSQL
const mockDB = {
  users: [],
  teachers: [],
  students: [],
  classes: [],
  timetables: [],
  attendance_records: [],
  messages: [],
  roles: []
};

// Initialize mock data
export const initializeMockData = async () => {
  try {
    // Clear existing data
    Object.keys(mockDB).forEach(key => {
      mockDB[key] = [];
    });

    // Hash passwords - using correct format
    // Teachers: password = teacher name (uppercase)
    const narashimaHash = await bcryptjs.hash('NARASHIMA', 10);
    const ramireddyHash = await bcryptjs.hash('RAMIREDDY', 10);
    const pavaniHash = await bcryptjs.hash('PAVANI', 10);

    // Add 3 teachers
    mockDB.users.push(
      { id: 1, email: 'NARASHIMA@cbit.edu.in', role: 'teacher', password_hash: narashimaHash },
      { id: 2, email: 'RAMIREDDY@cbit.edu.in', role: 'teacher', password_hash: ramireddyHash },
      { id: 3, email: 'PAVANI@cbit.edu.in', role: 'teacher', password_hash: pavaniHash }
    );

    mockDB.teachers.push(
      { id: 1, user_id: 1, name: 'NARASHIMA', contact: '9999999991', department: 'CSE' },
      { id: 2, user_id: 2, name: 'RAMIREDDY', contact: '9999999992', department: 'CSE' },
      { id: 3, user_id: 3, name: 'PAVANI', contact: '9999999993', department: 'CSE' }
    );

    // Add class
    mockDB.classes.push(
      { id: 1, name: 'CSE-A', teacher_id: 1, semester: 1, section: 'A' }
    );

    // Add 60 students with correct password format
    let userId = 4;
    for (let i = 1; i <= 60; i++) {
      const rollNum = `242P1A${String(i + 500).slice(-2)}`;
      const email = `${rollNum}@cbit.edu.in`;
      
      // Student password = roll number (uppercase)
      const studentHash = await bcryptjs.hash(rollNum.toUpperCase(), 10);
      
      mockDB.users.push({
        id: userId,
        email: email,
        role: 'student',
        password_hash: studentHash
      });

      mockDB.students.push({
        id: i,
        user_id: userId,
        roll_number: rollNum,
        name: `Student ${i}`,
        class_id: 1,
        batch: '2024'
      });

      userId++;
    }

    // Add timetable entries
    const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Programming', 'Database'];
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    let timetableId = 1;
    for (let day = 0; day < days.length; day++) {
      mockDB.timetables.push({
        id: timetableId++,
        class_id: 1,
        uploaded_by: 1,
        week_day: days[day],
        start_time: '09:00',
        end_time: '10:00',
        subject: subjects[day % subjects.length]
      });
    }

    // Add sample attendance
    const today = new Date();
    for (let i = 1; i <= 60; i++) {
      for (let d = 0; d < 5; d++) {
        const date = new Date(today);
        date.setDate(date.getDate() - d);
        
        mockDB.attendance_records.push({
          id: (i * 5) + d,
          student_id: i,
          class_id: 1,
          date: date.toISOString().split('T')[0],
          status: Math.random() > 0.1 ? 'present' : 'absent',
          marked_by: 1
        });
      }
    }

    console.log('✅ Mock database initialized successfully');
  } catch (err) {
    console.error('Error initializing mock database:', err);
    throw err;
  }
};

// Mock pool query function
export const mockQuery = async (sql, params = []) => {
  // Parse the SQL to determine what operation to perform
  const sqlUpper = sql.toUpperCase();

  try {
    // SELECT queries
    if (sqlUpper.includes('SELECT')) {
      // User login query - SELECT u.id, u.email, u.role, u.password_hash FROM users u WHERE u.email = $1 AND u.role = $2
      if (sqlUpper.includes('FROM USERS') && (sqlUpper.includes('EMAIL') || sqlUpper.includes('WHERE'))) {
        const email = params[0];
        const role = params[1];
        console.log(`🔍 Mock DB: Looking for user ${email} with role ${role}`);
        const user = mockDB.users.find(u => u.email === email && u.role === role);
        console.log(`✅ Mock DB: Found user:`, user ? 'YES' : 'NO');
        return {
          rows: user ? [user] : [],
          rowCount: user ? 1 : 0
        };
      }

      // Get students
      if (sqlUpper.includes('FROM STUDENTS')) {
        // If it's a WHERE query, find specific student
        if (sqlUpper.includes('WHERE') && sqlUpper.includes('USER_ID')) {
          const userId = params[0];
          const student = mockDB.students.find(s => s.user_id === userId);
          return {
            rows: student ? [student] : [],
            rowCount: student ? 1 : 0
          };
        }
        // Otherwise return all students
        return {
          rows: mockDB.students,
          rowCount: mockDB.students.length
        };
      }

      // Get teachers
      if (sqlUpper.includes('FROM TEACHERS')) {
        // If it's a WHERE query, find specific teacher
        if (sqlUpper.includes('WHERE') && sqlUpper.includes('USER_ID')) {
          const userId = params[0];
          const teacher = mockDB.teachers.find(t => t.user_id === userId);
          return {
            rows: teacher ? [teacher] : [],
            rowCount: teacher ? 1 : 0
          };
        }
        // Otherwise return all teachers
        return {
          rows: mockDB.teachers,
          rowCount: mockDB.teachers.length
        };
      }

      // Get timetable
      if (sqlUpper.includes('FROM TIMETABLES')) {
        return {
          rows: mockDB.timetables,
          rowCount: mockDB.timetables.length
        };
      }

      // Get attendance
      if (sqlUpper.includes('FROM ATTENDANCE_RECORDS')) {
        return {
          rows: mockDB.attendance_records,
          rowCount: mockDB.attendance_records.length
        };
      }

      // Get messages
      if (sqlUpper.includes('FROM MESSAGES')) {
        return {
          rows: mockDB.messages,
          rowCount: mockDB.messages.length
        };
      }

      // Get profile
      if (sqlUpper.includes('FROM TEACHERS') || sqlUpper.includes('FROM STUDENTS')) {
        if (sqlUpper.includes('WHERE')) {
          const table = sqlUpper.includes('TEACHERS') ? mockDB.teachers : mockDB.students;
          return {
            rows: table.slice(0, 1),
            rowCount: 1
          };
        }
      }
    }

    // INSERT queries
    if (sqlUpper.includes('INSERT')) {
      if (sqlUpper.includes('ATTENDANCE')) {
        const record = {
          id: mockDB.attendance_records.length + 1,
          student_id: params[0],
          class_id: params[1],
          date: params[2],
          status: params[3],
          marked_by: params[4]
        };
        mockDB.attendance_records.push(record);
        return { rows: [record], rowCount: 1 };
      }

      if (sqlUpper.includes('MESSAGES')) {
        const message = {
          id: mockDB.messages.length + 1,
          from_teacher_id: params[0],
          to_student_id: params[1] || null,
          subject: params[2],
          body: params[3],
          is_broadcast: params[4] || false
        };
        mockDB.messages.push(message);
        return { rows: [message], rowCount: 1 };
      }
    }

    // UPDATE queries
    if (sqlUpper.includes('UPDATE')) {
      if (sqlUpper.includes('ATTENDANCE')) {
        const record = mockDB.attendance_records.find(r => r.id === params[0]);
        if (record) {
          record.status = params[1];
          return { rows: [record], rowCount: 1 };
        }
      }

      if (sqlUpper.includes('TEACHERS') || sqlUpper.includes('STUDENTS')) {
        return { rows: [], rowCount: 1 };
      }
    }

    // Default response
    return { rows: [], rowCount: 0 };
  } catch (err) {
    throw err;
  }
};

export default {
  query: mockQuery
};
