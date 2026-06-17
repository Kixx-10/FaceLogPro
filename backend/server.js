const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const router = require("./Routes/router");

dotenv.config();
const cookieParser=require('cookie-parser')
const app = express();

app.use(express.json());
app.use(cookieParser())

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

// Router setup
app.use("/smartAttendance", router);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MongoURL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });