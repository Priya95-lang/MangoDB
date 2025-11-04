const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Load models
const User = mongoose.model('User');
const Group = mongoose.model('Group');
const UserGroup = mongoose.model('UserGroup');

router.get('/', async (req, res) => {
  try {
    const users = await User.find({});
    const groups = await Group.find({});
    const userGroups = await UserGroup.find({})
      .populate('user_id')
      .populate('group_id');

    res.render('dashboard', { users, groups, userGroups });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).send('Error loading dashboard');
  }
});

module.exports = router;
