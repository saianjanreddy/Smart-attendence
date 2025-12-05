import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { teacherAPI, attendanceAPI, messageAPI } from '../utils/api';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [students, setStudents] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { toasts, showToast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    showToast('Logged out successfully', 'success');
    setTimeout(() => navigate('/'), 500);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Smart Attendance</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-700">Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="btn-secondary">Logout</button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 flex-wrap">
          {['dashboard', 'students', 'attendance', 'messages', 'profile'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'students' && <StudentManagement />}
        {activeTab === 'attendance' && <AttendanceMarking />}
        {activeTab === 'messages' && <Messaging />}
        {activeTab === 'profile' && <Profile />}
      </div>

      <Toast toasts={toasts} />
    </div>
  );
};

const Dashboard = () => {
  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const response = await teacherAPI.getAnalytics(1, new Date().toISOString().slice(0, 7));
        setAnalytics(response.data);
      } catch (err) {
        console.error('Failed to load analytics', err);
      }
    };
    loadAnalytics();
  }, []);

  const chartData = analytics.slice(0, 10).map(item => ({
    name: item.roll_number,
    attendance: parseFloat(item.attendance_percentage) || 0
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <h3 className="text-lg font-semibold">Total Students</h3>
          <p className="text-4xl font-bold mt-2">{analytics.length}</p>
        </div>
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <h3 className="text-lg font-semibold">Avg Attendance</h3>
          <p className="text-4xl font-bold mt-2">
            {analytics.length > 0
              ? (analytics.reduce((sum, s) => sum + (parseFloat(s.attendance_percentage) || 0), 0) / analytics.length).toFixed(1)
              : 0}%
          </p>
        </div>
        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <h3 className="text-lg font-semibold">Classes</h3>
          <p className="text-4xl font-bold mt-2">1</p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Attendance Chart (First 10 Students)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="attendance" fill="#2563EB" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await teacherAPI.getStudents();
      setStudents(response.data);
    } catch (err) {
      showToast('Failed to load students', 'error');
    }
  };

  const handleCSVUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await teacherAPI.uploadStudents(formData);
      showToast(response.data.message, 'success');
      loadStudents();
    } catch (err) {
      showToast(err.response?.data?.error || 'Upload failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Upload Students</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <input
            type="file"
            accept=".csv"
            onChange={handleCSVUpload}
            disabled={loading}
            className="hidden"
            id="csv-upload"
          />
          <label htmlFor="csv-upload" className="cursor-pointer">
            <p className="text-gray-600">Drag and drop CSV or click to upload</p>
            <p className="text-sm text-gray-500 mt-1">Format: roll_number, name, email</p>
          </label>
        </div>
      </div>

      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Students ({students.length})</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Roll Number</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{student.roll_number}</td>
                  <td className="px-4 py-2">{student.name}</td>
                  <td className="px-4 py-2">{student.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AttendanceMarking = () => {
  const [students, setStudents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const { showToast } = useToast();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const response = await teacherAPI.getStudents();
      setStudents(response.data);
      const attendanceMap = {};
      response.data.forEach(s => {
        attendanceMap[s.id] = 'present';
      });
      setAttendance(attendanceMap);
    } catch (err) {
      showToast('Failed to load students', 'error');
    }
  };

  const handleMarkAll = (status) => {
    const newAttendance = {};
    students.forEach(s => {
      newAttendance[s.id] = status;
    });
    setAttendance(newAttendance);
  };

  const handleSubmit = async () => {
    try {
      const attendanceData = students.map(s => ({
        student_id: s.id,
        status: attendance[s.id] || 'present'
      }));

      await attendanceAPI.markBulk({
        class_id: 1,
        date: selectedDate,
        attendance_data: attendanceData
      });

      showToast('Attendance marked successfully', 'success');
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to mark attendance', 'error');
    }
  };

  return (
    <div className="space-y-4">
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Mark Attendance</h3>

        <div className="mb-4 flex gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleMarkAll('present')}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Mark All Present
            </button>
            <button
              onClick={() => handleMarkAll('absent')}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {students.map(student => (
            <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">{student.name}</p>
                <p className="text-sm text-gray-600">{student.roll_number}</p>
              </div>
              <select
                value={attendance[student.id] || 'present'}
                onChange={(e) => setAttendance({ ...attendance, [student.id]: e.target.value })}
                className="px-3 py-1 border rounded-lg"
              >
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
              </select>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          className="w-full btn-primary mt-4"
        >
          Submit Attendance
        </button>
      </div>
    </div>
  );
};

const Messaging = () => {
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [students, setStudents] = useState([]);
  const [isBroadcast, setIsBroadcast] = useState(true);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    const loadStudents = async () => {
      try {
        const response = await teacherAPI.getStudents();
        setStudents(response.data);
      } catch (err) {
        showToast('Failed to load students', 'error');
      }
    };
    loadStudents();
  }, []);

  const handleSend = async () => {
    if (!subject || !message) {
      showToast('Subject and message are required', 'error');
      return;
    }

    try {
      await messageAPI.send({
        subject,
        body: message,
        to_student_id: isBroadcast ? null : selectedStudent,
        is_broadcast: isBroadcast
      });

      showToast('Message sent successfully', 'success');
      setSubject('');
      setMessage('');
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to send message', 'error');
    }
  };

  return (
    <div className="card max-w-2xl">
      <h3 className="text-xl font-semibold mb-4">Send Message</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message Type</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={isBroadcast}
                onChange={() => setIsBroadcast(true)}
              />
              <span>Broadcast to All</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={!isBroadcast}
                onChange={() => setIsBroadcast(false)}
              />
              <span>Send to Individual</span>
            </label>
          </div>
        </div>

        {!isBroadcast && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Student</label>
            <select
              value={selectedStudent || ''}
              onChange={(e) => setSelectedStudent(e.target.value ? parseInt(e.target.value) : null)}
              className="input-field"
            >
              <option value="">Choose a student...</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.name} ({s.roll_number})</option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Message subject"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message..."
            rows={5}
            className="input-field"
          />
        </div>

        <button
          onClick={handleSend}
          className="btn-primary w-full"
        >
          Send Message
        </button>
      </div>
    </div>
  );
};

const Profile = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      const parsed = JSON.parse(userData);
      setName(parsed.name || '');
      setContact(parsed.contact || '');
    }
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await profileAPI.updateProfile({ name, contact });
      showToast('Profile updated successfully', 'success');
    } catch (err) {
      showToast(err.response?.data?.error || 'Failed to update profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-md">
      <h3 className="text-xl font-semibold mb-4">My Profile</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={user?.email || ''} disabled className="input-field opacity-50" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
          <input
            type="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="input-field"
          />
        </div>

        <button
          onClick={handleUpdate}
          disabled={loading}
          className="btn-primary w-full disabled:opacity-50"
        >
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </div>
    </div>
  );
};

export default TeacherDashboard;
