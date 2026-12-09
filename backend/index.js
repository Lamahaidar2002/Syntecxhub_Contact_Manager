const mongoose = require("mongoose");
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const contactRoutes = require("./routes/contactRoutes");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/api/contacts", contactRoutes);

app.get("/", (req, res) => {
  res.send("Contact Manager API is running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error.message);
  });

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});