const Category = require("../models/Category");
async function getAllCategories(req, res, next) { try { res.json(await Category.find().sort({ label: 1 })); } catch (error) { next(error); } }
async function getCategoryById(req, res, next) { try { const category = await Category.findById(req.params.id); if (!category) return res.status(404).json({ error: "Catégorie introuvable" }); res.json(category); } catch (error) { next(error); } }
module.exports = { getAllCategories, getCategoryById };
