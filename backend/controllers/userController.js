const User = require("../models/User");
const Pin = require("../models/Pin");

// @desc  Get user profile by ID
// @route GET /api/users/:id
// @access Public
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get all pins by a specific user
// @route GET /api/users/:id/pins
// @access Public
const getUserPins = async (req, res) => {
  try {
    const pins = await Pin.find({ userId: req.params.id })
      .sort({ createdAt: -1 })
      .populate("userId", "username avatar");
    res.json(pins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Update current user's profile
// @route PUT /api/users/profile
// @access Private
const updateProfile = async (req, res) => {
  try {
    const { username, bio, avatar } = req.body;
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (username) user.username = username;
    if (bio !== undefined) user.bio = bio;
    if (avatar) user.avatar = avatar;

    const updated = await user.save();
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getUser, getUserPins, updateProfile };
