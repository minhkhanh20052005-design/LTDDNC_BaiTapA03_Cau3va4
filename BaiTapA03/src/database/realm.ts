import Realm from 'realm';

// 1. Định nghĩa Schema (Cấu trúc bảng User)
const UserSchema = {
  name: 'User',
  properties: {
    id: 'int',
    name: 'string',
    email: 'string',
  },
  primaryKey: 'id',
};

// 2. Mở kết nối Realm
let realm: Realm;

export const getRealm = async () => {
  if (!realm || realm.isClosed) {
    realm = await Realm.open({
      schema: [UserSchema],
      schemaVersion: 1,
    });
  }
  return realm;
};

// 3. Hàm lưu thông tin User sau khi Login
export const saveUserToRealm = async (user: any) => {
  const db = await getRealm();
  db.write(() => {
    db.create('User', user, Realm.UpdateMode.Modified);
  });
};

// 4. Hàm lấy thông tin User đang đăng nhập
export const getUserFromRealm = async () => {
  const db = await getRealm();
  const users = db.objects('User');
  return users.length > 0 ? users[0] : null;
};

// 5. Hàm xóa User (Dùng khi Logout)
export const clearUserRealm = async () => {
    const db = await getRealm();
    db.write(() => {
        db.deleteAll();
    });
}