import bcryptjs from 'bcryptjs';
import pool from '../config/database.js';
import { initializeDatabase } from './migrate.js';

const seedDatabase = async () => {
  try {
    // Initialize tables first
    await initializeDatabase();

    // Clear existing data (for fresh seed)
    await pool.query('TRUNCATE users, teachers, students, classes, timetables, attendance_records, messages CASCADE;');

    // Hash passwords
    const hashPassword = async (password) => {
      const salt = await bcryptjs.genSalt(10);
      return bcryptjs.hash(password, salt);
    };

    // Create teachers
    const teachers = [
      { email: 'NARASHIMA@cbit.edu.in', password: 'NARASHIMA', name: 'NARASHIMA' },
      { email: 'RAMIREDDY@cbit.edu.in', password: 'RAMIREDDY', name: 'RAMIREDDY' },
      { email: 'PAVANI@cbit.edu.in', password: 'PAVANI', name: 'PAVANI' }
    ];

    const teacherIds = [];
    for (const teacher of teachers) {
      const passwordHash = await hashPassword(teacher.password);
      const result = await pool.query(
        'INSERT INTO users (email, role, password_hash) VALUES ($1, $2, $3) RETURNING id',
        [teacher.email, 'teacher', passwordHash]
      );
      const userId = result.rows[0].id;
      teacherIds.push(userId);

      await pool.query(
        'INSERT INTO teachers (user_id, name, contact, department) VALUES ($1, $2, $3, $4)',
        [userId, teacher.name, '9876543210', 'CSE']
      );
    }

    console.log('✅ Teachers created');

    // Create class
    const classResult = await pool.query(
      'INSERT INTO classes (name, teacher_id, semester, section) VALUES ($1, $2, $3, $4) RETURNING id',
      ['CSE-A', teacherIds[0], 1, 'A']
    );
    const classId = classResult.rows[0].id;

    // Create 60 students
    const studentIds = [];
    for (let i = 1; i <= 60; i++) {
      const rollNumber = `242P1A05${String(i).padStart(2, '0')}`;
      const email = `${rollNumber}@cbit.edu.in`;
      const passwordHash = await hashPassword(rollNumber);

      const userResult = await pool.query(
        'INSERT INTO users (email, role, password_hash) VALUES ($1, $2, $3) RETURNING id',
        [email, 'student', passwordHash]
      );
      const userId = userResult.rows[0].id;

      const studentResult = await pool.query(
        'INSERT INTO students (user_id, roll_number, name, class_id, batch) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [userId, rollNumber, `Student ${i}`, classId, '2024']
      );
      studentIds.push(studentResult.rows[0].id);
    }

    console.log('✅ 60 Students created');

    // Create sample timetable
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const subjects = ['Data Structures', 'Algorithms', 'Database Systems', 'Web Development', 'Software Engineering'];

    for (let i = 0; i < days.length; i++) {
      await pool.query(
        'INSERT INTO timetables (class_id, uploaded_by, week_day, start_time, end_time, subject) VALUES ($1, $2, $3, $4, $5, $6)',
        [classId, teacherIds[0], days[i], '09:00:00', '10:30:00', subjects[i]]
      );
    }

    console.log('✅ Timetable created');

    // Create sample attendance records for past 5 days
    for (let dayOffset = 1; dayOffset <= 5; dayOffset++) {
      const date = new Date();
      date.setDate(date.getDate() - dayOffset);
      const dateStr = date.toISOString().split('T')[0];

      for (let j = 0; j < studentIds.length; j++) {
        const status = Math.random() > 0.1 ? 'present' : 'absent'; // 90% present
        await pool.query(
          'INSERT INTO attendance_records (student_id, class_id, date, status, marked_by) VALUES ($1, $2, $3, $4, $5)',
          [studentIds[j], classId, dateStr, status, teacherIds[0]]
        );
      }
    }

    console.log('✅ Sample attendance records created');

    // Create sample messages
    await pool.query(
      'INSERT INTO messages (from_teacher_id, subject, body, is_broadcast) VALUES ($1, $2, $3, $4)',
      [teacherIds[0], 'Welcome to Class', 'Welcome to the DSA class. Looking forward to great semester!', true]
    );

    console.log('✅ Sample messages created');
    console.log('\n🎉 Database seeding complete!\n');
    console.log('Sample Credentials:');
    console.log('Teachers:');
    teachers.forEach(t => console.log(`  ${t.email} / ${t.password}`));
    console.log('\nStudents:');
    console.log('  242P1A0501@cbit.edu.in / 242P1A0501');
    console.log('  242P1A0502@cbit.edu.in / 242P1A0502');
    console.log('  ... up to 242P1A0560@cbit.edu.in / 242P1A0560');

    process.exit(0);
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDatabase();
