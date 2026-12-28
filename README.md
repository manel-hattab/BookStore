# BookStore
Librairie en ligne en stack MERN, avec une interface client et une interface admin.

## Modèles
User, Profile (1:1), Category, Book (1:N), Order (N:N avec Book)

## Lancement local
1. Backend : `cd backend`, `npm install`, créer `.env` d'après `.env.example`, puis `npm run dev`
2. Frontend : `cd frontend`, `npm install`, créer `.env` avec `VITE_API_URL=http://localhost:5000/api`, puis `npm run dev`