const express = require("express");
const router = express.Router();
const { getUser, getUserPins, updateProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

router.get("/:id", getUser);
router.get("/:id/pins", getUserPins);
router.put("/profile", protect, updateProfile);

module.exports = router;
