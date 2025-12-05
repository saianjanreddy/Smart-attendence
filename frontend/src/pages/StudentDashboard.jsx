import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentAPI, messageAPI, profileAPI } from '../utils/api';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('attendance');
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
          {['attendance', 'timetable', 'messages', 'profile'].map(tab => (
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

        {activeTab === 'attendance' && <AttendanceView />}
        {activeTab === 'timetable' && <TimetableView />}
        {activeTab === 'messages' && <MessagesView />}
        {activeTab === 'profile' && <ProfileView />}
      </div>

      <Toast toasts={toasts} />
    </div>
  );
};

const AttendanceView = () => {
  const [attendance, setAttendance] = useState(null);
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    loadAttendance();
  }, [month]);

  const loadAttendance = async () => {
    setLoading(true);
    try {
      const response = await studentAPI.getAttendance(month);
      setAttendance(response.data);
    } catch (err) {
      showToast('Failed to load attendance', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  const stats = attendance?.statistics || {};
  const records = attendance?.records || [];

  const pieData = [
    { name: 'Present', value: stats.present_days || 0 },
    { name: 'Absent', value: stats.absent_days || 0 },
    { name: 'Late', value: stats.late_days || 0 }
  ];

  const COLORS = ['#10b981', '#ef4444', '#f59e0b'];

  return (
    <div className="space-y-6">
      <div className="card">
        <h3 className="text-xl font-semibold mb-4">Attendance Statistics</h3>

        <div className="mb-4">
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="input-field w-48"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-lg">
            <p className="text-sm font-medium opacity-90">Total Days</p>
            <p className="text-3xl font-bold">{stats.total_days || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-lg">
            <p className="text-sm font-medium opacity-90">Present</p>
            <p className="text-3xl font-bold">{stats.present_days || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white p-4 rounded-lg">
            <p className="text-sm font-medium opacity-90">Absent</p>
            <p className="text-3xl font-bold">{stats.absent_days || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-4 rounded-lg">
            <p className="text-sm font-medium opacity-90">Attendance %</p>
            <p className="text-3xl font-bold">{stats.attendance_percentage || 0}%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-4">Attendance Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Daily Records</h4>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {records.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No records for this month</p>
              ) : (
                records.map(record => (
                  <div key={record.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">{new Date(record.date).toLocaleDateString()}</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      record.status === 'present' ? 'bg-green-100 text-green-800' :
                      record.status === 'absent' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TimetableView = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const loadTimetable = async () => {
      try {
        const response = await studentAPI.getTimetable();
        setTimetable(response.data);
      } catch (err) {
        showToast('Failed to load timetable', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadTimetable();
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const groupedByDay = {};

  days.forEach(day => {
    groupedByDay[day] = timetable.filter(t => t.week_day === day);
  });

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-6">My Timetable</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {days.map(day => (
          <div key={day} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-3">{day}</h4>
            {groupedByDay[day].length === 0 ? (
              <p className="text-gray-600 text-sm">No classes</p>
            ) : (
              <div className="space-y-3">
                {groupedByDay[day].map(session => (
                  <div key={session.id} className="bg-white rounded-lg p-3 shadow-sm">
                    <p className="font-medium text-gray-800">{session.subject}</p>
                    <p className="text-sm text-gray-600">
                      {session.start_time} - {session.end_time}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const MessagesView = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const response = await messageAPI.getMessages();
        setMessages(response.data);
      } catch (err) {
        showToast('Failed to load messages', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadMessages();
  }, []);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Messages ({messages.length})</h3>

      {messages.length === 0 ? (
        <div className="card text-center py-8 text-gray-500">
          No messages yet
        </div>
      ) : (
        messages.map(msg => (
          <div key={msg.id} className="card">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-semibold text-gray-800">{msg.subject}</h4>
                <p className="text-sm text-gray-600">From: {msg.teacher_name}</p>
              </div>
              <span className="text-xs text-gray-500">
                {new Date(msg.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-gray-700">{msg.body}</p>
            {msg.is_broadcast && (
              <span className="inline-block mt-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">
                Broadcast
              </span>
            )}
          </div>
        ))
      )}
    </div>
  );
};

const ProfileView = () => {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
      const parsed = JSON.parse(userData);
      setName(parsed.name || '');
    }
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await profileAPI.updateProfile({ name });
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
          <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number</label>
          <input type="text" value={user?.roll_number || ''} disabled className="input-field opacity-50" />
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

export default StudentDashboard;
