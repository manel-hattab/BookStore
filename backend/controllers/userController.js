const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const generateToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1d' });

// La réponse ne contient jamais le mot de passe
const authResponse = (user) => ({
  token: generateToken(user._id, user.role),
  user: { _id: user._id, name: user.name, email: user.email, role: user.role }
});

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Nom, email et mot de passe requis' });
    }
    if (typeof email !== 'string' || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Mot de passe : au moins 6 caractères' });
    }
    if (await User.findOne({ email })) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role: 'user' });

    return res.status(201).json(authResponse(user));
  } catch (err) {
    const status = err.name === 'ValidationError' ? 400 : 500;
    return res.status(status).json({ message: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    return res.status(200).json(authResponse(user));
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

const getMe = (req, res) => res.status(200).json(req.user);

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    return res.status(200).json(users);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = { registerUser, loginUser, getMe, getAllUsers };