// Transforme une erreur Mongoose en code HTTP adapté
const handleError = (res, err) => {
  let status = err.status || 500;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (err.code === 11000) status = 409; // doublon sur un champ unique
  return res.status(status).json({ message: err.message });
};

module.exports = handleError;