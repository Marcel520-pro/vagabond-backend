require("dotenv").config();
const express = require("express");
const cors = require("cors");

const categoriesRoutes = require("./src/routes/categories.routes");
const servicesRoutes = require("./src/routes/services.routes");
const authRoutes = require("./src/routes/auth.routes");
const ordersRoutes = require("./src/routes/orders.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/categories", categoriesRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", ordersRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Talento API opérationnelle" });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Route introuvable" });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Erreur serveur" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Talento API démarrée sur http://localhost:${PORT}`);
});
