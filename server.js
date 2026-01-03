const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const habitRoutes = require("./routes/habitRoutes");

const app = express();

/* ✅ CORS FIX */
app.use(cors({
  origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

/* Routes */
app.use("/api/habits", habitRoutes);

/* MongoDB connection */
mongoose.connect("mongodb://127.0.0.1:27017/habitDB")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

/* Start server */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});