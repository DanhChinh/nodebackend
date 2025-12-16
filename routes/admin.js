var express = require('express');
var router = express.Router();
var requireLogin = require("../middlewares/authMiddleware");
const data = [
    {
        id: 1,
        name: "An",
        age: 20
    },
    {
        id: 2,
        name: "Bình",
        age: 22
    },
    {
        id: 3,
        name: "Chi",
        age: 21
    }
];

// Route cần đăng nhập
router.get('/', requireLogin, (req, res) => {

    res.render('admin', {
        userName: 'admin',
        data: data
    });
});
module.exports = router;