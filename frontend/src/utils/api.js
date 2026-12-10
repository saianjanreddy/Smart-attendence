import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '/api' : undefined);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  if (!API_URL) {
    return Promise.reject(new Error('Backend is not configured. Set VITE_API_URL to the deployed API URL.'));
  }

  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (role, email, password) => api.post('/auth/login', { role, email, password }),
  logout: () => api.post('/auth/logout'),
};

export const teacherAPI = {
  getStudents: () => api.get('/teacher/students'),
  uploadStudents: (formData) => api.post('/teacher/upload-students', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  createTimetable: (data) => api.post('/teacher/timetable', data),
  getAnalytics: (classId, month) => api.get(`/teacher/analytics/class/${classId}`, { params: { month } }),
};

export const studentAPI = {
  getTimetable: () => api.get('/student/timetable'),
  getAttendance: (month) => api.get('/student/attendance', { params: { month } }),
};

export const attendanceAPI = {
  markAttendance: (data) => api.post('/attendance/mark', data),
  markBulk: (data) => api.post('/attendance/mark-bulk', data),
  getRecord: (id) => api.get(`/attendance/${id}`),
  updateRecord: (id, data) => api.put(`/attendance/${id}`, data),
  getClassAttendance: (classId, month) => api.get(`/attendance/class/${classId}`, { params: { month } }),
};

export const messageAPI = {
  send: (data) => api.post('/messages/send', data),
  getMessages: () => api.get('/messages/me'),
  getSentMessages: () => api.get('/messages/sent'),
};

export const profileAPI = {
  getProfile: () => api.get('/profile/me'),
  updateProfile: (data) => api.put('/profile/me', data),
};

export default api;
