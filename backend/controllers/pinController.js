const Pin = require("../models/Pin");
const cloudinary = require("../config/cloudinary");

// @desc  Get all pins (newest first)
// @route GET /api/pins
// @access Public
const getAllPins = async (req, res) => {
  try {
    const pins = await Pin.find()
      .sort({ createdAt: -1 })
      .populate("userId", "username avatar");
    res.json(pins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get single pin
// @route GET /api/pins/:id
// @access Public
const getPin = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id).populate(
      "userId",
      "username avatar"
    );
    if (!pin) return res.status(404).json({ message: "Pin not found" });
    res.json(pin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Create pin (image uploaded via multer → cloudinary)
// @route POST /api/pins
// @access Private
const createPin = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    const { title, description, tags } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const pin = await Pin.create({
      title,
      description: description || "",
      image: req.file.path,           // cloudinary secure URL
      imagePublicId: req.file.filename, // cloudinary public_id
      userId: req.user._id,
      tags: tags ? tags.split(",").map((t) => t.trim()) : [],
    });

    const populated = await pin.populate("userId", "username avatar");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Delete pin (owner only, also removes from cloudinary)
// @route DELETE /api/pins/:id
// @access Private
const deletePin = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id);
    if (!pin) return res.status(404).json({ message: "Pin not found" });

    if (pin.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorised" });
    }

    // Remove image from Cloudinary
    if (pin.imagePublicId) {
      await cloudinary.uploader.destroy(pin.imagePublicId);
    }

    await pin.deleteOne();
    res.json({ message: "Pin deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Like / unlike a pin (toggle)
// @route PUT /api/pins/:id/like
// @access Private
const likePin = async (req, res) => {
  try {
    const pin = await Pin.findById(req.params.id);
    if (!pin) return res.status(404).json({ message: "Pin not found" });

    const userId = req.user._id.toString();
    const alreadyLiked = pin.likes.some((id) => id.toString() === userId);

    if (alreadyLiked) {
      pin.likes = pin.likes.filter((id) => id.toString() !== userId);
    } else {
      pin.likes.push(req.user._id);
    }

    await pin.save();
    res.json({ likes: pin.likes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllPins, getPin, createPin, deletePin, likePin };
