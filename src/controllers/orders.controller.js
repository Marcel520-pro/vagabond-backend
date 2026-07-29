const { v4: uuidv4 } = require("uuid");
const Order = require("../models/Order");
const Service = require("../models/Service");

async function createOrder(req, res, next) {
  try {
    const service = await Service.findById(req.body.serviceId);
    if (!service) return res.status(404).json({ error: "Service introuvable" });
    const order = await Order.create({ _id: `ord-${uuidv4().slice(0, 8)}`, serviceId: service.id, buyerId: req.user.id, sellerId: service.sellerId, price: service.price });
    res.status(201).json(order);
  } catch (error) { next(error); }
}

async function getMyOrders(req, res, next) { try { res.json(await Order.find({ $or: [{ buyerId: req.user.id }, { sellerId: req.user.id }] }).sort({ createdAt: -1 })); } catch (error) { next(error); } }

async function updateOrderStatus(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    const { status } = req.body;
    if (!order) return res.status(404).json({ error: "Commande introuvable" });
    if (order.buyerId !== req.user.id && order.sellerId !== req.user.id) return res.status(403).json({ error: "Action non autorisée" });
    if (!["en_attente", "en_cours", "livre", "valide"].includes(status)) return res.status(400).json({ error: "Statut de commande invalide" });
    if (req.user.id === order.buyerId && status !== "valide") return res.status(403).json({ error: "Le client peut uniquement valider la livraison" });
    if (req.user.id === order.sellerId && !["en_cours", "livre"].includes(status)) return res.status(403).json({ error: "Le prestataire peut démarrer ou livrer la commande" });
    order.status = status; await order.save(); res.json(order);
  } catch (error) { next(error); }
}
module.exports = { createOrder, getMyOrders, updateOrderStatus };
