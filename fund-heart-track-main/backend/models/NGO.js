const mongoose = require("mongoose");

const ngoSchema = new mongoose.Schema({
  name: String,
  location: String,
  mission: String,
  totalFunds: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("NGO", ngoSchema);