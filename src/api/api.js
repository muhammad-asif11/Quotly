import axios from 'axios';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// auto swtich
const BASE_URL =
  Platform.OS === 'android'
    // ? 'http://10.0.2.2:5000'   // If you're using emulator, you MUST use:
    // 👇 change to your IP when using real phone
    ? 'http://10.51.192.148:5000'
    : 'http://localhost:5000';

export const api = axios.create({
  baseURL: BASE_URL,
});

// Attach Token Automatically
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});