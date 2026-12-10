import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../utils/api';
import { useToast } from '../hooks/useToast';
import { Toast } from '../components/Toast';

const RoleSelect = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Smart Attendance</h1>
        <p className="text-blue-100 mb-12">Select your role to continue</p>

        {!selectedRole ? (
          <div className="flex gap-8 justify-center">
            <button
              onClick={() => setSelectedRole('teacher')}
              className="group relative w-48 h-48 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-5xl mb-4">👨‍🏫</div>
                <h2 className="text-xl font-bold text-gray-800">Teacher</h2>
                <p className="text-gray-600 text-sm mt-2">Manage attendance</p>
              </div>
            </button>

            <button
              onClick={() => setSelectedRole('student')}
              className="group relative w-48 h-48 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-5xl mb-4">👨‍🎓</div>
                <h2 className="text-xl font-bold text-gray-800">Student</h2>
                <p className="text-gray-600 text-sm mt-2">View attendance</p>
              </div>
            </button>
          </div>
        ) : (
          <Login role={selectedRole} onBack={() => setSelectedRole(null)} />
        )}
      </div>
    </div>
  );
};

const Login = ({ role, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toasts, showToast } = useToast();

  const placeholders = role === 'teacher'
    ? { email: 'TEACHERNAME@cbit.edu.in', password: 'TEACHERNAME' }
    : { email: '242P1A0501@cbit.edu.in', password: '242P1A0501' };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(role, email, password);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      showToast('Login successful!', 'success');
      setTimeout(() => {
        navigate(role === 'teacher' ? '/teacher' : '/student');
      }, 500);
    } catch (err) {
      const error = err.response?.data?.error || err.message || 'Login failed';
      showToast(error, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-slide-in max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {role === 'teacher' ? 'Teacher' : 'Student'} Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder={placeholders.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              placeholder={placeholders.password}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {role === 'teacher' 
                ? 'Password format: TEACHERNAME (uppercase)' 
                : 'Password format: Roll number (uppercase)'}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <button
          onClick={onBack}
          className="w-full mt-4 btn-secondary"
        >
          Back
        </button>
      </div>

      <Toast toasts={toasts} />
    </div>
  );
};

export default RoleSelect;
