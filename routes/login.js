var express = require('express');
var router = express.Router();
console.log("login.js")

router.get('/', (req, res) => {
    res.render('login');
});


router.post('/', (req, res) => {
    const { username, password } = req.body;
    console.log(username, password)
    // Demo login
    if (username === "admin" && password === "1") {
        console.log("pass")
        req.session.user = { userName: username };
        return res.redirect('/admin');
    }
    console.log('login err')
    res.redirect('/login');
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;