const mongoose = require("mongoose");

const dataSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    emp_id: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    faceDescriptor: { type: Array, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("UserData", dataSchema);
