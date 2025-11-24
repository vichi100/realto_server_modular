// services/auth.service.js

const OTPModel = require("../models/system/otp");
const User = require("../models/user/user");
const uniqueId = require("../utils/helpers").uniqueId;

class AuthService {

  async generateOTP(mobile) {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await OTPModel.create({
      otp,
      mobile,
      created_at: new Date()
    });

    return otp;
  }

  async verifyOTP(mobile, otp) {
    const doc = await OTPModel.findOne({ mobile }).sort({ created_at: -1 });

    if (!doc) return { success: false, message: "OTP not found" };
    if (doc.otp !== otp) return { success: false, message: "Invalid OTP" };

    // Valid OTP => continue
    return { success: true };
  }

  async findOrCreateUser(mobile, role = "employee") {
    let user = await User.findOne({ mobile });

    if (!user) {
      user = await User.create({
        user_id: uniqueId(),
        mobile,
        role,
        created_at: new Date()
      });
    }

    return user;
  }

  async login(mobile, otp) {
    const verification = await this.verifyOTP(mobile, otp);
    if (!verification.success) return verification;

    const user = await this.findOrCreateUser(mobile);

    return {
      success: true,
      user: {
        user_id: user.user_id,
        mobile: user.mobile,
        role: user.role
      }
    };
  }
}

module.exports = new AuthService();
