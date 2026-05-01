import { api } from './api';

// REGISTER
export const registerUser = async (name, surname, number, email, password) => {
  try {
    const res = await api.post('/api/auth/register', {
      name,
      surname,
      email,
      password,
      number,
    });
    console.log('Register success:', res.data);
    return res.data;
  } catch (error) {
    console.log('Register ERROR:', error.response?.data || error.message);
    throw error;
  }
};

// LOGIN
export const loginUser = async (email, password) => {
  const res = await api.post('/api/auth/login', {
    email,
    password,
  });
  console.log('login info', res);
  return res.data;
};
