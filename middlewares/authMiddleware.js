function requireLogin(req, res, next) {
    // Ví dụ: kiểm tra nếu user đã đăng nhập (dùng session)
    if (req.session && req.session.user) {
        return next();  // Đã đăng nhập -> đi tiếp
    }

    // Nếu chưa đăng nhập -> chuyển hướng sang trang login
    res.redirect('/login');
}

module.exports = requireLogin;
