const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, verifyOTP } = require('../controllers/authController');
const { validateRegister, validateEmail } = require('../middlewares/validation');
const authLimiter = require('../middlewares/rateLimit');

router.post('/register', validateRegister, register);
router.post('/login', authLimiter, login);
router.post('/forgot-password', authLimiter, validateEmail, forgotPassword);

router.post('/verify-otp', authLimiter, verifyOTP);

module.exports = router;