const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI est absente du fichier .env');
  }
  await mongoose.connect(uri);
  console.log('Connexion à MongoDB Atlas réussie');
}

module.exports = connectDB;