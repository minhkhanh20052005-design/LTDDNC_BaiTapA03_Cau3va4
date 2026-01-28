require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const users = []; 
const otpStore = {}; 

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendOTP = async (email, type) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    console.log(`>>> OTP cho ${email} (${type}): ${otp}`); 

    try {
        await transporter.sendMail({
            from: 'App Demo',
            to: email,
            subject: 'Mã xác thực OTP của bạn',
            text: `Mã OTP của bạn là: ${otp}. Mã có hiệu lực trong 5 phút.`
        });
    } catch (err) {
        console.log('Lỗi gửi mail (có thể bỏ qua nếu test local):', err.message);
    }
    return otp;
};

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ message: 'Email đã tồn tại' });
    }

    const otp = await sendOTP(email, 'REGISTER');
    
    otpStore[email] = { 
        code: otp, 
        type: 'REGISTER', 
        data: { name, email, password } 
    };

    res.json({ message: 'OTP đã được gửi đến email!' });
};

exports.forgotPassword = async (req, res) => {
    const { email } = req.body;
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ message: 'Email không tồn tại trong hệ thống' });

    const otp = await sendOTP(email, 'FORGOT');
    
    otpStore[email] = { 
        code: otp, 
        type: 'FORGOT',
        data: { email }
    };

    res.json({ message: 'OTP đã được gửi đến email để đặt lại mật khẩu!' });
};

exports.verifyOTP = async (req, res) => {
    const { email, otp, newPassword } = req.body; // newPassword chỉ dùng khi Reset pass
    const storedData = otpStore[email];

    if (!storedData || storedData.code !== otp) {
        return res.status(400).json({ message: 'Mã OTP không đúng hoặc đã hết hạn' });
    }

    if (storedData.type === 'REGISTER') {
        // Hash password và tạo user thật
        const hashedPassword = await bcrypt.hash(storedData.data.password, 10);
        users.push({ 
            id: Date.now(), 
            name: storedData.data.name, 
            email: storedData.data.email, 
            password: hashedPassword 
        });
        delete otpStore[email]; // Xóa OTP sau khi dùng
        return res.status(201).json({ message: 'Đăng ký thành công! Bạn có thể đăng nhập.' });

    } else if (storedData.type === 'FORGOT') {
        // Đổi mật khẩu
        if (!newPassword) return res.status(400).json({ message: 'Vui lòng nhập mật khẩu mới' });
        
        const user = users.find(u => u.email === email);
        user.password = await bcrypt.hash(newPassword, 10);
        
        delete otpStore[email];
        return res.json({ message: 'Đổi mật khẩu thành công!' });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Email hoặc mật khẩu sai' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, 'SECRET_KEY', { expiresIn: '1h' });
    res.json({ 
        message: 'Đăng nhập thành công', 
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
};