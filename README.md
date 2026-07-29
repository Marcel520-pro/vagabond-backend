# Talento — Backend

API REST en Node.js / Express pour la marketplace de services Talento.
Le frontend (React) est séparé et consomme cette API.

## Installation

```bash
cd talento-backend
npm install
cp .env.example .env
npm run dev
```

Le serveur démarre sur `http://localhost:5000`.

## Structure

```
talento-backend/
  server.js                  # point d'entrée
  src/
    data/                    # données en mémoire (à remplacer par une vraie DB)
    controllers/              # logique métier
    routes/                   # définition des endpoints
    middleware/                # auth JWT
    utils/                    # helpers (jwt)
```

## Endpoints principaux

| Méthode | Route                     | Auth | Description                     |
|---------|---------------------------|------|----------------------------------|
| GET     | /api/categories           | non  | Liste des catégories             |
| GET     | /api/services              | non  | Liste des services (filtre: `?categoryId=` `?q=`) |
| GET     | /api/services/:id          | non  | Détail d'un service              |
| POST    | /api/services              | oui  | Créer un service (vendeur)       |
| DELETE  | /api/services/:id          | oui  | Supprimer son propre service     |
| POST    | /api/auth/register          | non  | Créer un compte                  |
| POST    | /api/auth/login              | non  | Se connecter                     |
| POST    | /api/orders                | oui  | Passer une commande sur un service |
| GET     | /api/orders/mine            | oui  | Voir ses commandes (achats/ventes) |
| PATCH   | /api/orders/:id/status      | oui  | Mettre à jour le statut d'une commande |

Auth : envoyer le token JWT reçu à la connexion dans l'en-tête
`Authorization: Bearer <token>`.

## Prochaine étape

Les données sont actuellement stockées en mémoire (tableaux JS) et sont donc
réinitialisées à chaque redémarrage du serveur. Pour la suite, brancher une
vraie base de données (MongoDB avec Mongoose, ou PostgreSQL avec Prisma)
en remplaçant le contenu de `src/data/` par des requêtes DB.
