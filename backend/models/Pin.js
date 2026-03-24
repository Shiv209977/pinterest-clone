const mongoose = require("mongoose");

const pinSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
    image:       { type: String, required: true },
    imagePublicId: { type: String, default: "" }, // for cloudinary deletion
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    tags:  [{ type: String, trim: true }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pin", pinSchema);
