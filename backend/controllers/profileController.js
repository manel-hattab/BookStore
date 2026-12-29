const Profile = require('../models/profileModel');
const handleError = require('../utils/handleError');

const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id })
      .populate('user', 'name email role');
    return res.status(200).json(profile); // null s'il n'existe pas encore
  } catch (err) {
    return handleError(res, err);
  }
};

const updateMyProfile = async (req, res) => {
  try {
    const profile = (await Profile.findOne({ user: req.user._id }))
      || new Profile({ user: req.user._id });

    ['phone', 'address', 'image'].forEach((field) => {
      if (req.body?.[field] !== undefined) profile[field] = req.body[field];
    });

    await profile.save();
    await profile.populate('user', 'name email role');
    return res.status(200).json(profile);
  } catch (err) {
    return handleError(res, err);
  }
};
    const deleteMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndDelete({ user: req.user._id });
    if (!profile) return res.status(404).json({ message: 'Aucun profil à supprimer' });
    return res.status(200).json({ message: 'Profil supprimé' });
  } catch (err) {
    return handleError(res, err);
  }
};
module.exports = { getMyProfile, updateMyProfile, deleteMyProfile };