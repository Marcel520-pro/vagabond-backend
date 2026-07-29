const mongoose = require("mongoose");
const modelOptions = require("./model-options");
module.exports = mongoose.model("Order", new mongoose.Schema({
  _id: { type: String, required: true }, serviceId: { type: String, ref: "Service", required: true, index: true },
  buyerId: { type: String, ref: "User", required: true, index: true }, sellerId: { type: String, ref: "User", required: true, index: true },
  price: { type: Number, required: true, min: 1 }, status: { type: String, enum: ["en_attente", "en_cours", "livre", "valide"], default: "en_attente" },
}, modelOptions));
