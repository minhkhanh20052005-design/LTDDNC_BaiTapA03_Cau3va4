import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Image, 
  Alert, 
  ScrollView, 
  TextInput,
  FlatList
} from 'react-native';
import { getUserFromRealm, clearUserRealm } from '../database/realm';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CATEGORIES = [
  { id: 1, name: 'Apple', color: '#000' },
  { id: 2, name: 'Samsung', color: '#1428a0' },
  { id: 3, name: 'Xiaomi', color: '#ff6900' },
  { id: 4, name: 'Oppo', color: '#00ba49' },
  { id: 5, name: 'Realme', color: '#ffc107' },
];

const PRODUCTS = [
  { 
    id: 1, 
    name: 'iPhone 15 Pro Max', 
    price: '34.990.000₫', 
    image: 'https://cdn-icons-png.flaticon.com/512/644/644458.png',
    rating: '4.9' 
  },
  { 
    id: 2, 
    name: 'Samsung Galaxy S24', 
    price: '28.990.000₫', 
    image: 'https://cdn-icons-png.flaticon.com/512/11529/11529206.png',
    rating: '4.8' 
  },
  { 
    id: 3, 
    name: 'Xiaomi 14 Ultra', 
    price: '24.990.000₫', 
    image: 'https://cdn-icons-png.flaticon.com/512/3437/3437364.png',
    rating: '4.7' 
  },
  { 
    id: 4, 
    name: 'iPhone 13', 
    price: '15.990.000₫', 
    image: 'https://cdn-icons-png.flaticon.com/512/0/191.png',
    rating: '4.5' 
  },
];

const HomeScreen = ({ navigation }: any) => {
  const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUserFromRealm();
      if (user) setUserInfo(user);
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    Alert.alert('Đăng xuất', 'Bạn muốn đăng xuất ngay?', [
      { text: 'Hủy', style: 'cancel' },
      { 
        text: 'Đồng ý', 
        onPress: async () => {
            await AsyncStorage.removeItem('accessToken'); 
            await clearUserRealm();
            navigation.replace('Login');
        }
      }
    ]);
  };

  return (
    <View className="flex-1 bg-gray-50">
      {/* --- HEADER --- */}
      <View className="bg-blue-600 pt-12 pb-4 px-4 rounded-b-3xl shadow-lg">
        {/* Dòng chào hỏi + Nút Logout */}
        <View className="flex-row justify-between items-center mb-4">
          <View>
            <Text className="text-blue-200 text-xs">Xin chào,</Text>
            <Text className="text-white text-xl font-bold">
              {userInfo?.name || 'Khách hàng'} 👋
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout} className="bg-blue-500 p-2 rounded-full">
             {/* Dùng Text làm icon tạm thời nếu chưa cài thư viện Icon */}
             <Text className="text-white font-bold">LOGOUT ↪</Text>
          </TouchableOpacity>
        </View>

        {/* Thanh tìm kiếm */}
        <View className="bg-white flex-row items-center px-4 py-2 rounded-xl">
          <Text className="text-gray-400 mr-2">🔍</Text>
          <TextInput 
            placeholder="Tìm kiếm điện thoại..." 
            className="flex-1 text-gray-700 font-medium"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-4 mt-4" showsVerticalScrollIndicator={false}>
        
        {/* --- BANNER QUẢNG CÁO --- */}
        <View className="bg-indigo-500 rounded-2xl h-40 justify-center px-6 mb-6 shadow-md overflow-hidden relative">
           <View className="z-10">
              <Text className="text-yellow-300 font-bold text-lg">SIÊU SALE 📢</Text>
              <Text className="text-white text-2xl font-bold mt-1">Giảm đến 50%</Text>
              <Text className="text-white mt-2 bg-indigo-700 self-start px-3 py-1 rounded-lg text-xs">Mua ngay</Text>
           </View>
           {/* Hình trang trí banner (Dùng View tròn làm họa tiết) */}
           <View className="absolute -right-5 -bottom-10 bg-white/20 w-40 h-40 rounded-full" />
        </View>

        {/* --- DANH MỤC HÃNG (Categories) --- */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Thương hiệu nổi bật</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity key={cat.id} className="mr-4 items-center">
                <View 
                  className="w-16 h-16 rounded-full items-center justify-center mb-1 shadow-sm" 
                  style={{ backgroundColor: '#fff' }}
                >
                  {/* Chữ cái đầu của hãng làm logo */}
                  <Text className="text-xl font-bold" style={{color: cat.color}}>
                    {cat.name.charAt(0)}
                  </Text>
                </View>
                <Text className="text-gray-600 text-xs font-medium">{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* --- DANH SÁCH SẢN PHẨM (Grid) --- */}
        <View className="mb-20">
          <View className="flex-row justify-between items-end mb-3">
             <Text className="text-lg font-bold text-gray-800">Sản phẩm mới</Text>
             <Text className="text-blue-600 text-sm font-bold">Xem tất cả</Text>
          </View>
          
          <View className="flex-row flex-wrap justify-between">
            {PRODUCTS.map((product) => (
              <TouchableOpacity 
                key={product.id} 
                className="bg-white w-[48%] rounded-xl p-3 mb-4 shadow-sm border border-gray-100"
              >
                {/* Ảnh sản phẩm (Dùng link online) */}
                <Image 
                  source={{ uri: product.image }} 
                  className="w-full h-32 mb-2" 
                  resizeMode="contain"
                />
                
                <Text className="text-gray-800 font-bold text-base mb-1" numberOfLines={1}>
                  {product.name}
                </Text>
                
                <View className="flex-row items-center mb-1">
                   <Text className="text-yellow-500 text-xs mr-1">⭐ {product.rating}</Text>
                   <Text className="text-gray-400 text-xs">| Đã bán 1k+</Text>
                </View>

                <View className="flex-row justify-between items-center mt-1">
                  <Text className="text-blue-600 font-bold text-sm">
                    {product.price}
                  </Text>
                  <View className="bg-blue-600 rounded-full w-6 h-6 items-center justify-center">
                    <Text className="text-white text-xs">+</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;