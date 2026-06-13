const express = require("express");
const router = express.Router();
const NGO = require("../models/NGO");

// GET NGOs
router.get("/", async (req, res) => {
  const ngos = await NGO.find();
  res.json(ngos);
});

module.exports = router;