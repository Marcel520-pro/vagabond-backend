const express = require("express");
const router = express.Router();
const { requireAuth } = require("../middleware/auth.middleware");
const {
  getAllServices,
  getServiceById,
  createService,
  deleteService,
} = require("../controllers/services.controller");

router.get("/", getAllServices);
router.get("/:id", getServiceById);
router.post("/", requireAuth, createService);
router.delete("/:id", requireAuth, deleteService);

module.exports = router;
