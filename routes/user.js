const express = require("express");
const {handleUsignup} = require('../controllers/user');

const router = express.Router();

router.post('/', handleUsignup)


module.exports = router;