// controllers/auth.controller.js

const AuthService = require("../services/auth.service");

class AuthController {

  async sendOTP(req, res, next) {
    try {
      const { mobile } = req.body;

      const otp = await AuthService.generateOTP(mobile);

      res.json({
        success: true,
        message: "OTP sent",
        otp // remove in production
      });
    } catch (err) {
      next(err);
    }
  }

  async login(req, res, next) {
    try {
      const { mobile, otp } = req.body;

      const result = await AuthService.login(mobile, otp);

      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AuthController();
