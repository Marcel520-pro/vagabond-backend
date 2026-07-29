const mongoose = require("mongoose");
const modelOptions = require("./model-options");
const serviceSchema = new mongoose.Schema({
  _id: { type: String, required: true }, title: { type: String, required: true, trim: true },
  categoryId: { type: String, ref: "Category", required: true, index: true }, sellerId: { type: String, ref: "User", required: true, index: true },
  price: { type: Number, required: true, min: 1 }, rating: { type: Number, default: 0, min: 0, max: 5 }, reviews: { type: Number, default: 0, min: 0 },
  image: { type: String, default: null }, description: { type: String, default: "" },
}, modelOptions);
serviceSchema.index({ title: "text", description: "text" });
module.exports = mongoose.model("Service", serviceSchema);
