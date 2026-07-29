const bcrypt = require("bcryptjs");
const Category = require("../models/Category");
const Service = require("../models/Service");
const User = require("../models/User");

async function seedDatabase() {
  if (await Category.countDocuments()) return;
  const password = await bcrypt.hash("password123", 10);
  await Category.insertMany([
    { _id: "cat-1", label: "Développement Web", slug: "developpement-web" }, { _id: "cat-2", label: "Design Graphique", slug: "design-graphique" }, { _id: "cat-3", label: "Rédaction & Traduction", slug: "redaction-traduction" }, { _id: "cat-4", label: "Marketing Digital", slug: "marketing-digital" }, { _id: "cat-5", label: "Vidéo & Animation", slug: "video-animation" }, { _id: "cat-6", label: "Musique & Audio", slug: "musique-audio" },
  ]);
  await User.insertMany(["Aline K.", "Moussa D.", "Nadia F.", "Paul N."].map((name, index) => ({ _id: `usr-${index + 1}`, name, email: `${["aline", "moussa", "nadia", "paul"][index]}@example.com`, password, role: "seller" })));
  await Service.insertMany([
    { _id: "srv-1", title: "Je crée un site vitrine moderne en React", categoryId: "cat-1", sellerId: "usr-1", price: 45000, rating: 4.9, reviews: 212, image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=800&q=80", description: "Développement d'un site vitrine réactif avec React et Node.js." },
    { _id: "srv-2", title: "Je conçois votre identité visuelle complète", categoryId: "cat-2", sellerId: "usr-2", price: 30000, rating: 5, reviews: 158, image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80", description: "Logo, charte graphique et déclinaisons pour votre marque." },
    { _id: "srv-3", title: "Je rédige vos articles de blog optimisés SEO", categoryId: "cat-3", sellerId: "usr-3", price: 15000, rating: 4.8, reviews: 96, image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80", description: "Rédaction d'articles optimisés pour le référencement naturel." },
    { _id: "srv-4", title: "Je gère vos campagnes publicitaires Meta Ads", categoryId: "cat-4", sellerId: "usr-4", price: 50000, rating: 4.9, reviews: 143, image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80", description: "Création et optimisation de campagnes publicitaires Facebook/Instagram." },
  ]);
  console.log("MongoDB seed data created");
}
module.exports = { seedDatabase };
