const mongoose = require("mongoose");
const modelOptions = require("./model-options");
module.exports = mongoose.model("User", new mongoose.Schema({
  _id: { type: String, required: true }, name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false }, role: { type: String, enum: ["buyer", "seller"], default: "buyer" },
}, modelOptions));
