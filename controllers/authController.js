const User = require("../models/User");
const bcrypt = require("bcryptjs");
const Counter = require("../models/counter");
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    // 🔥 auto increment id
    const counter = await Counter.findOneAndUpdate(
      { name: "userId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const user = await User.create({
      userId: counter.seq,
      username,
      password: hashedPassword,
    });

    res.json({ message: "User registered", user });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login success",
      token,
      user,
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};