import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import OTPScreen from './src/screens/OTPScreen';
import HomeScreen from './src/screens/HomeScreen';

const Stack = createNativeStackNavigator();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        {/* Màn hình Đăng Nhập (Mặc định) - Ẩn header */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />

        {/* Màn hình Đăng Ký */}
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ title: 'Đăng Ký Tài Khoản' }} 
        />

        {/* Màn hình Quên Mật Khẩu */}
        <Stack.Screen 
          name="ForgotPassword" 
          component={ForgotPasswordScreen} 
          options={{ title: 'Khôi Phục Mật Khẩu' }} 
        />

        <Stack.Screen name="OTP" component={OTPScreen} options={{ title: 'Xác Thực' }} />

        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Trang Chủ', headerBackVisible: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;