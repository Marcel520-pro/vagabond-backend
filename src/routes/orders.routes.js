const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth.middleware");
const {
  createOrder,
  getMyOrders,
  updateOrderStatus,
} = require("../controllers/orders.controller");

router.post("/", requireAuth, createOrder);
router.get("/mine", requireAuth, getMyOrders);
router.patch("/:id/status", requireAuth, updateOrderStatus);

module.exports = router;
