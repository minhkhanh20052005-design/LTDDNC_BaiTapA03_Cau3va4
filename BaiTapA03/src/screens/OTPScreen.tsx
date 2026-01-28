import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import axiosClient from '../api/axiosClient';
import { globalStyles } from '../styles/globalStyles';

const OTPScreen = ({ route, navigation }: any) => {
  const { email, type } = route.params; 
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState(''); 
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!otp) return Alert.alert('Lỗi', 'Vui lòng nhập mã OTP');
    if (type === 'FORGOT' && !newPassword) return Alert.alert('Lỗi', 'Vui lòng nhập mật khẩu mới');

    setLoading(true);
    try {
      await axiosClient.post('/api/verify-otp', {
        email,
        otp,
        newPassword: type === 'FORGOT' ? newPassword : undefined
      });
      
      Alert.alert('Thành công', type === 'REGISTER' ? 'Đăng ký thành công!' : 'Đổi mật khẩu thành công!');
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); 
    } catch (error: any) {
      const msg = error.response?.data?.message || 'Mã OTP không đúng';
      Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Xác Thực OTP</Text>
      <Text style={{ textAlign: 'center', marginBottom: 20 }}>
        Mã OTP đã được gửi đến: {email}
      </Text>
      
      <TextInput 
        placeholder="Nhập mã OTP (6 số)" 
        value={otp} 
        onChangeText={setOtp} 
        style={globalStyles.input}
        keyboardType="numeric"
        maxLength={6}
      />

      {}
      {type === 'FORGOT' && (
        <TextInput 
          placeholder="Nhập mật khẩu mới" 
          value={newPassword} 
          onChangeText={setNewPassword} 
          secureTextEntry
          style={globalStyles.input}
        />
      )}

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" />
      ) : (
        <TouchableOpacity style={globalStyles.button} onPress={handleVerify}>
          <Text style={globalStyles.buttonText}>XÁC NHẬN</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default OTPScreen;