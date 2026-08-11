const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Register
exports.register = async (req, res) => {
  try {
    const { username, password, email, fname, lname } = req.body;

    const exists = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (exists) {
      return res.status(400).json({
        message: "Username หรือ Email ถูกใช้งานแล้ว",
      });
    }

    const user = await User.create({
      username,
      password,
      email,
      fname,
      lname,
    });

    res.status(201).json({
      message: "สมัครสมาชิกสำเร็จ",
      user,
    });
  } catch (err) {
  console.error(err);

  res.status(500).json({
    message: err.message,
    error: err,
  });
}
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({
        message: "ไม่พบผู้ใช้",
      });
    }

    const match = await user.comparePassword(password);

    if (!match) {
      return res.status(400).json({
        message: "รหัสผ่านไม่ถูกต้อง",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};