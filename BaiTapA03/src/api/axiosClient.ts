import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const axiosClient = axios.create({
  baseURL: 'http://10.0.2.2:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.log('Token hết hạn, cần đăng nhập lại');
    }
    if (error.response && error.response.status === 429) {
      console.log('Bạn gửi quá nhiều yêu cầu, vui lòng chờ chút!');
    }
    return Promise.reject(error);
  }
);

export default axiosClient;