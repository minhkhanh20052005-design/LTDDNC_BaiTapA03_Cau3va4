import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  Alert, 
  TouchableOpacity, 
  ActivityIndicator 
} from 'react-native';
import axiosClient from '../api/axiosClient';
import { globalStyles } from '../styles/globalStyles'; // Import style dùng chung

const RegisterScreen = ({ navigation }: any) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    try {
      await axiosClient.post('/api/register', { name, email, password });
      Alert.alert('Thông báo', 'Mã OTP đã được gửi vào email của bạn.');
      navigation.navigate('OTP', { email, type: 'REGISTER' });
    } catch (error: any) {
      const msg = error.response?.data?.errors?.[0]?.msg || error.response?.data?.message || 'Lỗi';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Đăng Ký Tài Khoản</Text>
      
      <TextInput 
        placeholder="Họ và tên" 
        value={name} 
        onChangeText={setName} 
        style={globalStyles.input} 
      />
      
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
        <TouchableOpacity style={globalStyles.button} onPress={handleRegister}>
          <Text style={globalStyles.buttonText}>ĐĂNG KÝ NGAY</Text>
        </TouchableOpacity>
      )}
      
      <View style={globalStyles.centerLink}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={globalStyles.linkText}>Đã có tài khoản? Đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default RegisterScreen;