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

const ForgotPasswordScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleForgotPassword = async () => {
    if(!email) return Alert.alert('Lỗi', 'Vui lòng nhập email');
    
    setLoading(true);
    try {
      await axiosClient.post('/api/forgot-password', { email });
      Alert.alert('Thông báo', 'Kiểm tra email để lấy mã OTP.');
      navigation.navigate('OTP', { email, type: 'FORGOT' });
    } catch (error: any) {
       const msg = error.response?.data?.message || 'Có lỗi xảy ra';
       Alert.alert('Lỗi', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Quên Mật Khẩu</Text>
      <Text style={{ textAlign: 'center', marginBottom: 20, color: '#666' }}>
        Nhập email đã đăng ký để nhận hướng dẫn khôi phục mật khẩu.
      </Text>
      
      <TextInput 
        placeholder="Email của bạn" 
        value={email} 
        onChangeText={setEmail} 
        style={globalStyles.input}
        autoCapitalize="none"
        keyboardType="email-address" 
      />
      
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" />
      ) : (
        <TouchableOpacity style={globalStyles.button} onPress={handleForgotPassword}>
          <Text style={globalStyles.buttonText}>GỬI YÊU CẦU</Text>
        </TouchableOpacity>
      )}
      
      <View style={globalStyles.centerLink}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={globalStyles.linkTextDanger}>Quay lại Đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ForgotPasswordScreen;