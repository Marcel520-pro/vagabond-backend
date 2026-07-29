// Stockage en mémoire. A remplacer par une vraie base de données (MongoDB / PostgreSQL).
let users = [
  {
    id: "usr-1",
    name: "Aline K.",
    email: "aline@example.com",
    // mot de passe: "password123" (haché au démarrage, voir seed ci-dessous si besoin)
    password: "$2a$10$w8m2G8Y0uS8p8n0hf3s0kO1e0m9p8mB1kQO1v5o8Z9x8y0m7q6n2a",
    role: "seller",
  },
];

module.exports = users;
