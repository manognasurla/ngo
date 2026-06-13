const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  name: String,
  amount: Number,

  // 🔥 IMPORTANT
  ngoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "NGO",
    required: true,
  },

  message: String,
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);