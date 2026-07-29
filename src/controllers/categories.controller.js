const categories = require("../data/categories.data");

function getAllCategories(req, res) {
  res.json(categories);
}

function getCategoryById(req, res) {
  const category = categories.find((c) => c.id === req.params.id);
  if (!category) {
    return res.status(404).json({ error: "Catégorie introuvable" });
  }
  res.json(category);
}

module.exports = { getAllCategories, getCategoryById };
