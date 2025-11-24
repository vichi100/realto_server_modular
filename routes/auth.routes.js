// routes/auth.routes.js

const router = require("express").Router();
const Controller = require("../controllers/auth.controller");

// Send OTP
router.post("/send-otp", Controller.sendOTP);

// Login
router.post("/login", Controller.login);

module.exports = router;
