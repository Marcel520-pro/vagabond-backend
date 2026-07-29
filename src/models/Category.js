const mongoose = require("mongoose");
const modelOptions = require("./model-options");
module.exports = mongoose.model("Category", new mongoose.Schema({
  _id: { type: String, required: true }, label: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
}, modelOptions));
