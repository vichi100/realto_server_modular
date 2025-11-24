// middleware/auth.middleware.js

const User = require("../models/user/user");

module.exports = async function (req, res, next) {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({ success: false, message: "Missing user ID" });
    }

    const user = await User.findOne({ user_id: userId });

    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid user" });
    }

    req.user = {
      id: user.user_id,
      role: user.role,
      mobile: user.mobile
    };

    next();
  } catch (err) {
    next(err);
  }
};
