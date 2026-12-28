# BookStore

Application de librairie en ligne réalisée avec la stack MERN. Les visiteurs peuvent parcourir les livres et les catégories ; les clients peuvent créer un compte, gérer leur panier et leurs commandes ; l’administration permet de gérer le catalogue, les commandes et les utilisateurs.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Modèles de données](#modèles-de-données)
- [Installation et lancement local](#installation-et-lancement-local)
- [Configuration](#configuration)
- [API](#api)
- [Sécurité et rôles](#sécurité-et-rôles)
- [Déploiement](#déploiement)
- [Correspondance avec le cahier des charges](#correspondance-avec-le-cahier-des-charges)

## Fonctionnalités

### Espace visiteur et client

- Consultation du catalogue, des détails d’un livre et des catégories.
- Recherche et filtrage des livres par catégorie.
- Inscription et connexion.
- Panier conservé dans le navigateur.
- Passage de commande avec adresse de livraison et consultation de ses commandes.
- Consultation et modification du profil.

### Espace administrateur

- Tableau de bord.
- Création, modification et suppression des livres et des catégories.
- Consultation des commandes et mise à jour de leur statut.
- Consultation des utilisateurs, modification de leur rôle et suppression selon les règles métier.

## Technologies

| Partie | Technologies |
| --- | --- |
| Front-end | React 18, Vite, React Router, Redux Toolkit, React Redux, Axios |
| Back-end | Node.js, Express 5 |
| Base de données | MongoDB, Mongoose |
| Authentification | JSON Web Token (JWT), bcryptjs |
| Hébergement prévu | MongoDB Atlas, Render (API), Vercel (interface) |

## Architecture

```text
BookStore/
├── backend/
│   ├── config/          # Connexion MongoDB
│   ├── controllers/     # Logique métier et réponses HTTP
│   ├── middlewares/     # Authentification et autorisation
│   ├── models/          # Schémas Mongoose
│   ├── routes/          # Routes de l’API
│   ├── utils/           # Gestion commune des erreurs
│   ├── server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/  # Composants réutilisables
    │   ├── layouts/     # Interfaces client et administration
    │   ├── pages/       # Pages et écrans d’administration
    │   ├── redux/       # Store, authentification et panier
    │   └── services/    # Configuration Axios
    ├── vercel.json
    └── vite.config.js
```

## Modèles de données

Le back-end contient cinq modèles Mongoose :

| Modèle | Rôle et principales relations |
| --- | --- |
| `User` | Compte, email, mot de passe haché et rôle (`user` ou `admin`). |
| `Profile` | Profil rattaché à un utilisateur unique (`user` → `User`), avec téléphone, adresse et image. |
| `Category` | Catégorie de livres. |
| `Book` | Livre avec titre, auteur, prix, stock et référence à une catégorie (`category` → `Category`). |
| `Order` | Commande rattachée à un utilisateur et contenant des lignes `items` (livre, quantité et prix). |

Une commande peut contenir plusieurs livres ; chaque ligne de commande référence un document `Book`. Les contrôleurs utilisent Mongoose `populate()` pour charger les catégories, les utilisateurs et les livres associés.

## Installation et lancement local

Prérequis : Node.js et npm, ainsi qu’une instance MongoDB locale ou un cluster MongoDB Atlas.

### 1. Configurer et démarrer l’API

Depuis la racine du dépôt :

```bash
cd backend
npm install
```

Créer `backend/.env` à partir de `backend/.env.example`, renseigner les variables (voir [Configuration](#configuration)), puis lancer :

```bash
npm run dev
```

L’API démarre par défaut sur `http://localhost:5000`. La route `GET /` renvoie un message de disponibilité.

### 2. Configurer et démarrer l’interface

Dans un deuxième terminal, depuis la racine du dépôt :

```bash
cd frontend
npm install
```

Créer `frontend/.env` contenant :

```env
VITE_API_URL=http://localhost:5000/api
```

Puis lancer le serveur Vite :

```bash
npm run dev
```

Ouvrir l’adresse affichée par Vite (par défaut `http://localhost:5173`).

Pour générer et prévisualiser la version de production du front-end :

```bash
npm run build
npm run preview
```

## Configuration

### Back-end — `backend/.env`

Le fichier `backend/.env.example` fournit le modèle suivant :

```env
PORT=5000
MONGODB_URI=
JWT_SECRET=
CLIENT_URL=
```

- `PORT` : port de l’API (5000 par défaut si la variable est absente).
- `MONGODB_URI` : URI de connexion MongoDB.
- `JWT_SECRET` : clé secrète privée utilisée pour signer les jetons JWT.
- `CLIENT_URL` : origine du front-end autorisée par CORS, par exemple `http://localhost:5173`.

### Front-end — `frontend/.env`

- `VITE_API_URL` : URL de base de l’API, avec le préfixe `/api` (par exemple `http://localhost:5000/api`).

Ne publiez jamais les fichiers `.env` ou leurs valeurs. Ils sont exclus du dépôt par `.gitignore`.

## API

Toutes les routes métier sont préfixées par `/api`. Sauf mention contraire, les routes d’administration exigent un jeton `Bearer` et le rôle `admin`.

| Méthode | Route | Accès | Description |
| --- | --- | --- | --- |
| `POST` | `/api/users/register` | Public | Créer un compte client |
| `POST` | `/api/users/login` | Public | Se connecter et obtenir un JWT |
| `GET` | `/api/users/me` | Connecté | Obtenir le compte courant |
| `GET` | `/api/users` | Admin | Lister les utilisateurs |
| `PUT` | `/api/users/:id/role` | Admin | Modifier le rôle d’un utilisateur |
| `DELETE` | `/api/users/:id` | Admin | Supprimer un utilisateur |
| `GET` | `/api/books` | Public | Lister les livres |
| `GET` | `/api/books/:id` | Public | Consulter un livre |
| `POST`, `PUT`, `DELETE` | `/api/books` et `/api/books/:id` | Admin | Gérer le catalogue |
| `GET` | `/api/categories` | Public | Lister les catégories |
| `POST`, `PUT`, `DELETE` | `/api/categories` et `/api/categories/:id` | Admin | Gérer les catégories |
| `GET`, `PUT` | `/api/profile` | Connecté | Consulter ou modifier son profil |
| `POST` | `/api/orders` | Client connecté | Créer une commande |
| `GET` | `/api/orders/my` | Client connecté | Consulter ses commandes |
| `GET` | `/api/orders` | Admin | Lister les commandes |
| `PUT` | `/api/orders/:id/status` | Admin | Mettre à jour le statut d’une commande |

## Sécurité et rôles

- Les mots de passe sont hachés avec `bcryptjs` avant leur enregistrement.
- La connexion renvoie un JWT signé avec `JWT_SECRET`, d’une durée de validité d’un jour.
- Le middleware `protect` attend l’en-tête `Authorization: Bearer <token>` sur les routes privées.
- Les rôles `user` et `admin` sont contrôlés côté API ; l’inscription publique crée un compte avec le rôle `user`.
- Axios ajoute le jeton aux requêtes et déconnecte l’utilisateur lorsqu’une réponse privée signale une session invalide.
- Le jeton et les informations utilisateur, ainsi que le panier, sont conservés dans `localStorage`.

Pour les essais, prévoyez un compte administrateur : l’inscription publique ne crée que des comptes `user`. La première attribution du rôle `admin` doit donc être effectuée de manière contrôlée dans la base de données ; ensuite, un administrateur peut gérer les rôles depuis l’interface.

## Déploiement

Le dépôt contient une configuration Vercel (`frontend/vercel.json`) pour rediriger les routes de l’application React. Les adresses de production ne sont pas renseignées dans le code ; le déploiement doit être configuré dans les services d’hébergement.

1. **MongoDB Atlas** : créer une base et définir son URI dans `MONGODB_URI` côté API.
2. **Render ou équivalent** : déployer le dossier `backend`, utiliser `npm install` pour l’installation et `npm start` pour lancer le serveur ; définir `PORT`, `MONGODB_URI`, `JWT_SECRET` et `CLIENT_URL`.
3. **Vercel ou équivalent** : déployer le dossier `frontend`, utiliser `npm run build` avec `dist` comme répertoire de sortie et définir `VITE_API_URL` avec l’URL publique de l’API suivie de `/api`.
4. Vérifier que `CLIENT_URL` correspond exactement à l’origine publique de l’interface et tester l’inscription, la connexion, la consultation du catalogue et le parcours de commande.

## Correspondance avec le cahier des charges

| Exigence | État observé dans le projet |
| --- | --- |
| Stack MERN et architecture modulaire | Présentes : React, Express, Mongoose, dossiers `routes/`, `controllers/`, `models/` et `middlewares/`. |
| Cinq modèles Mongoose | Présents : `User`, `Profile`, `Category`, `Book` et `Order`. |
| Authentification, hachage et rôles | Implémentés avec JWT, `bcryptjs` et les rôles `user` / `admin`. |
| Contrôle des routes privées | Implémenté dans le middleware `protect`, avec restrictions par rôle. |
| Chargement de relations avec `populate()` | Utilisé dans les contrôleurs des livres, profils et commandes. |
| Relation plusieurs-à-plusieurs demandée | Les commandes contiennent un tableau de lignes `items`, dont chaque `book` est une référence `ObjectId` vers `Book`. Cela représente le lien commande–livres, mais ce n’est pas un tableau direct d’ObjectIds ; à confirmer avec l’enseignant si cette forme satisfait l’exigence exacte du cours. |
| Techniques React du cours | Le projet utilise composants, hooks, React Router, formulaires, Redux Toolkit, Axios, intercepteurs et affichage conditionnel. |
| Déploiement public Atlas + API + front-end | À configurer et à vérifier dans les comptes d’hébergement ; aucune URL de production n’est documentée ici. |

Ce README décrit le code présent dans le dépôt. Les URL de production, un éventuel compte administrateur de démonstration et les captures d’écran peuvent être ajoutés une fois préparés, sans publier de secrets.
