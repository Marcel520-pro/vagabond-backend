const { v4: uuidv4 } = require("uuid");
const services = require("../data/services.data");

function getAllServices(req, res) {
  const { categoryId, q } = req.query;
  let result = services;

  if (categoryId) {
    result = result.filter((s) => s.categoryId === categoryId);
  }

  if (q) {
    const search = q.toLowerCase();
    result = result.filter((s) => s.title.toLowerCase().includes(search));
  }

  res.json(result);
}

function getServiceById(req, res) {
  const service = services.find((s) => s.id === req.params.id);
  if (!service) {
    return res.status(404).json({ error: "Service introuvable" });
  }
  res.json(service);
}

function createService(req, res) {
  const { title, categoryId, price, description, image } = req.body;

  if (req.user.role !== "seller") {
    return res.status(403).json({ error: "Seuls les prestataires peuvent publier un service" });
  }

  if (!title || !categoryId || !price) {
    return res.status(400).json({ error: "title, categoryId et price sont requis" });
  }

  if (Number(price) <= 0) {
    return res.status(400).json({ error: "Le prix doit être supérieur à zéro" });
  }

  const newService = {
    id: `srv-${uuidv4().slice(0, 8)}`,
    title,
    categoryId,
    sellerId: req.user.id,
    price: Number(price),
    rating: 0,
    reviews: 0,
    image: image || null,
    description: description || "",
  };

  services.push(newService);
  res.status(201).json(newService);
}

function deleteService(req, res) {
  const index = services.findIndex((s) => s.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Service introuvable" });
  }

  if (services[index].sellerId !== req.user.id) {
    return res.status(403).json({ error: "Action non autorisée" });
  }

  services.splice(index, 1);
  res.status(204).send();
}

module.exports = { getAllServices, getServiceById, createService, deleteService };
