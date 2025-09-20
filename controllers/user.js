import User from './models/user.js';

async function handleUsignup(req,res){
    const { name,email,password } = req.body;
    await User.create({
        name,
        email,
        password,
    });
    return res.render("home");
}

module.exports = handleUsignup();