const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/ngoDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ROUTES
app.use("/api/donations", require("./routes/donationRoutes"));
app.use("/api/ngos", require("./routes/ngoRoutes"));

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

app.listen(5000, () => console.log("Server running on port 5000"));