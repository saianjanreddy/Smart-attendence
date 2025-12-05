import jwt from 'jsonwebtoken';

export const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET || 'your_jwt_secret',
    { expiresIn: process.env.JWT_EXPIRE || '24h' }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');
  } catch (err) {
    return null;
  }
};

// Validate teacher email format: TEACHERNAME@cbit.edu.in
export const isValidTeacherEmail = (email) => {
  const pattern = /^[A-Z][A-Z]*@cbit\.edu\.in$/i;
  return pattern.test(email);
};

// Validate student email format: 242P1A0501@cbit.edu.in (or similar patterns)
export const isValidStudentEmail = (email) => {
  const pattern = /^[0-9]{3}P[0-9]A[0-9]{4}@cbit\.edu\.in$/i;
  return pattern.test(email);
};

// Validate teacher password: must match name in uppercase
export const isValidTeacherPassword = (password, email) => {
  const localPart = email.split('@')[0].toUpperCase();
  const normalizedPassword = password.toUpperCase();
  return normalizedPassword === localPart && /^[A-Z]+$/.test(normalizedPassword);
};

// Validate student password: must match roll number in uppercase
export const isValidStudentPassword = (password, email) => {
  const rollNumber = email.split('@')[0].toUpperCase();
  const normalizedPassword = password.toUpperCase();
  return normalizedPassword === rollNumber && /^[0-9]{3}P[0-9]A[0-9]{4}$/.test(normalizedPassword);
};
