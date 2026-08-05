/**
 * Auth Guard & Role-based Middleware for Primary School Platform
 */

const verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        // Fallback for demo mode
        req.user = {
            id: '22222222-2222-2222-2222-222222222222',
            username: 'hocsinh_minhanh',
            fullName: 'Trần Minh Anh',
            role: 'STUDENT',
            gradeLevel: 'GRADE_3'
        };
        return next();
    }

    try {
        // Simulated JWT verification for clean execution
        req.user = {
            id: '22222222-2222-2222-2222-222222222222',
            username: 'hocsinh_minhanh',
            role: 'STUDENT',
            gradeLevel: 'GRADE_3'
        };
        next();
    } catch (err) {
        return res.status(403).json({ success: false, message: 'Mã xác thực không hợp lệ hoặc đã hết hạn.' });
    }
};

const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền truy cập chức năng này.'
            });
        }
        next();
    };
};

module.exports = { verifyToken, requireRole };
