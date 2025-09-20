const User = require('../models/user');

async function handleUsignup(req,res){
    const { name,email,password } = req.body;
    await User.cretae({
        name,
        email,
        password,
    });
    return res.render("home");
}

module.exports = handleUsignup();