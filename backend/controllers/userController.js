const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const Profile = require('../models/profileModel');
const Order = require('../models/orderModel');
const handleError = require('../utils/handleError');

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
    return handleError(res, err);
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
    return handleError(res, err);
  }
};

const getMe = (req, res) => res.status(200).json(req.user);

const getAllUsers = async (req, res) => {
  try {
    return res.status(200).json(await User.find().select('-password'));
  } catch (err) {
    return handleError(res, err);
  }
};

const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body || {};
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Rôle invalide' });
    }
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Vous ne pouvez pas changer votre propre rôle' });
    }

    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });

    user.role = role;
    await user.save({ validateModifiedOnly: true });
    return res.status(200).json(user);
  } catch (err) {
    return handleError(res, err);
  }
};

const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre compte' });
    }
        // Refusé tant qu'une commande est en cours
    const activeOrder = await Order.exists({
      user: req.params.id,
      status: { $in: ['en_attente', 'confirmee', 'expediee'] }
    });
    if (activeOrder) {
      return res.status(400).json({ message: 'Cet utilisateur a une commande en cours' });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' });

    await Profile.deleteOne({ user: user._id });
    return res.status(200).json({ message: 'Utilisateur supprimé' });
  } catch (err) {
    return handleError(res, err);
  }
};


const deleteMyAccount = async (req, res) => {
  try {
    const activeOrder = await Order.exists({
      user: req.user._id,
      status: { $in: ['en_attente', 'confirmee', 'expediee'] }
    });
    if (activeOrder) {
      return res.status(400).json({ message: 'Vous avez une commande en cours' });
    }

    await Profile.deleteOne({ user: req.user._id });
    await User.findByIdAndDelete(req.user._id);
    return res.status(200).json({ message: 'Compte supprimé' });
  } catch (err) {
    return handleError(res, err);
  }
};module.exports = { registerUser, loginUser, getMe, getAllUsers, updateUserRole, deleteUser, deleteMyAccount };
