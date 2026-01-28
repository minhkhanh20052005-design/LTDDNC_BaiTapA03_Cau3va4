import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  // Khung bao ngoài (Container)
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  // Tiêu đề to (Title)
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  // Ô nhập liệu (Input)
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    fontSize: 16,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  // Nút bấm chính (Primary Button)
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Khu vực chứa các link ở dưới cùng (Footer)
  footer: {
    marginTop: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  // Link chữ xanh (Ví dụ: Đăng ký)
  linkText: {
    color: '#007AFF',
    fontSize: 15,
  },
  // Link chữ đỏ/cam (Ví dụ: Quên mật khẩu/Cảnh báo)
  linkTextDanger: {
    color: '#FF3B30',
    fontSize: 15,
  },
  // Link căn giữa (Dùng cho màn hình quên mật khẩu)
  centerLink: {
    marginTop: 20,
    alignItems: 'center',
  },
});