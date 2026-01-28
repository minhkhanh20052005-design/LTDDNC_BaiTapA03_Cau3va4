const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 10,
    message: { message: 'Quá nhiều yêu cầu, vui lòng thử lại sau 5 phút.' },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = authLimiter;