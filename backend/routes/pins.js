const express = require("express");
const router = express.Router();
const {
  getAllPins,
  getPin,
  createPin,
  deletePin,
  likePin,
} = require("../controllers/pinController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../utils/uploads");

router.get("/", getAllPins);
router.get("/:id", getPin);
router.post("/", protect, upload.single("image"), createPin);
router.delete("/:id", protect, deletePin);
router.put("/:id/like", protect, likePin);

module.exports = router;
