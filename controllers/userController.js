const User = require("../models/User");

// GET CURRENT USER
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      id: user.userId || user._id,
      username: user.username,
    });
  } catch (err) {
    res.status(500).json(err.message);
  }
};