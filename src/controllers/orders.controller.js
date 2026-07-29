const { v4: uuidv4 } = require("uuid");
const orders = require("../data/orders.data");
const services = require("../data/services.data");

function createOrder(req, res) {
  const { serviceId } = req.body;

  const service = services.find((s) => s.id === serviceId);
  if (!service) {
    return res.status(404).json({ error: "Service introuvable" });
  }

  const newOrder = {
    id: `ord-${uuidv4().slice(0, 8)}`,
    serviceId,
    buyerId: req.user.id,
    sellerId: service.sellerId,
    price: service.price,
    status: "en_attente", // en_attente | en_cours | livre | valide
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
}

function getMyOrders(req, res) {
  const mine = orders.filter(
    (o) => o.buyerId === req.user.id || o.sellerId === req.user.id
  );
  res.json(mine);
}

function updateOrderStatus(req, res) {
  const { status } = req.body;
  const order = orders.find((o) => o.id === req.params.id);

  const allowedStatuses = ["en_attente", "en_cours", "livre", "valide"];

  if (!order) {
    return res.status(404).json({ error: "Commande introuvable" });
  }

  if (order.buyerId !== req.user.id && order.sellerId !== req.user.id) {
    return res.status(403).json({ error: "Action non autorisée" });
  }

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "Statut de commande invalide" });
  }

  // A buyer can validate a delivery; a seller manages the work progress.
  if (req.user.id === order.buyerId && status !== "valide") {
    return res.status(403).json({ error: "Le client peut uniquement valider la livraison" });
  }

  if (req.user.id === order.sellerId && !["en_cours", "livre"].includes(status)) {
    return res.status(403).json({ error: "Le prestataire peut démarrer ou livrer la commande" });
  }

  order.status = status;
  res.json(order);
}

module.exports = { createOrder, getMyOrders, updateOrderStatus };
