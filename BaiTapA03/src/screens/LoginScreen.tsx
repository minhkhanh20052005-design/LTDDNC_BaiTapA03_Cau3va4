import React, { useState } from 'react';
import { saveUserToRealm } from '../database/realm';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosClient from '../api/axiosClient';
import { globalStyles } from '../styles/globalStyles'; // Import style dùng chung

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin');
      return;
    }
    setLoading(true);
    try {
      const response = await axiosClient.post('/api/login', { email, password });
      await AsyncStorage.setItem('accessToken', response.data.token);
      if (response.data.user) {
         await saveUserToRealm(response.data.user);
         console.log('Đã lưu user vào Realm:', response.data.user);
      }
      Alert.alert('Thành công', 'Đăng nhập thành công!');
      navigation.replace('Home');
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Đăng nhập thất bại';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Đăng Nhập</Text>

      <TextInput 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        style={globalStyles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput 
        placeholder="Mật khẩu" 
        value={password} 
        onChangeText={setPassword} 
        secureTextEntry 
        style={globalStyles.input}
      />

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" />
      ) : (
        <TouchableOpacity style={globalStyles.button} onPress={handleLogin}>
          <Text style={globalStyles.buttonText}>ĐĂNG NHẬP</Text>
        </TouchableOpacity>
      )}

      <View style={globalStyles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={globalStyles.linkText}>Đăng ký mới</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={globalStyles.linkTextDanger}>Quên mật khẩu?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default LoginScreen;