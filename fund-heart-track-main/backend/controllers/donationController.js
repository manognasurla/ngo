const Donation = require("../models/Donation");
const NGO = require("../models/NGO");

exports.createDonation = async (req, res) => {
  try {
    const { name, amount, ngoId, message } = req.body;

    const donation = new Donation({
      name,
      amount,
      ngoId,
      message,
    });

    const saved = await donation.save();

    // 🔥 IMPORTANT LINE
    await NGO.findByIdAndUpdate(ngoId, {
      $inc: { totalFunds: amount },
    });

    res.json(saved);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET donations
exports.getDonations = async (req, res) => {
  const donations = await Donation.find();
  res.json(donations);
};