// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');
// const Group = require('../models/Group');
// const UserGroup = require('../models/UserGroup');

// // Homepage
// router.get('/', async (req, res) => {
//   try {
//     const userGroups = await UserGroup.find().populate('user_id').populate('group_id');
//     const userCount = await User.countDocuments();
//     const groupCount = await Group.countDocuments();
//     const relationshipCount = await UserGroup.countDocuments();

//     res.render('index', { userGroups, userCount, groupCount, relationshipCount });
//   } catch (err) {
//     res.status(500).send('Error loading homepage');
//   }
// });

// // Add User Form
// router.get('/add-user', (req, res) => {
//   res.render('add-user');
// });

// // Add User Logic
// router.post('/add-user', async (req, res) => {
//   try {
//     const { name, email } = req.body;
//     await User.create({ name, email });
//     res.redirect('/');
//   } catch (err) {
//     res.status(500).send('Failed to add user');
//   }
// });

// // Add Group Form
// router.get('/add-group', (req, res) => {
//   res.render('add-group');
// });

// // Add Group Logic
// router.post('/add-group', async (req, res) => {
//   try {
//     const { name, topic } = req.body;
//     await Group.create({ name, topic });
//     res.redirect('/');
//   } catch (err) {
//     res.status(500).send('Failed to add group');
//   }
// });

// // Add Relationship Form
// router.get('/add', async (req, res) => {
//   const users = await User.find();
//   const groups = await Group.find();
//   res.render('add-relationship', { users, groups });
// });

// // Add Relationship Logic
// router.post('/add', async (req, res) => {
//   try {
//     const { user_id, group_id, role } = req.body;
//     await UserGroup.create({ user_id, group_id, role });
//     res.redirect('/');
//   } catch (err) {
//     res.status(500).send('Failed to link user to group');
//   }
// });

// module.exports = router;




const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Group = require('../models/Group');
const UserGroup = require('../models/UserGroup');

// Homepage
router.get('/', async (req, res) => {
  try {
    const userGroups = await UserGroup.find().populate('user_id').populate('group_id');
    const userCount = await User.countDocuments();
    const groupCount = await Group.countDocuments();
    const relationshipCount = await UserGroup.countDocuments();

    res.render('index', { userGroups, userCount, groupCount, relationshipCount });
  } catch (err) {
    res.status(500).send('Error loading homepage');
  }
});

// Add User Form
router.get('/add-user', (req, res) => {
  res.render('add-user');
});

// Add User Logic
router.post('/add-user', async (req, res) => {
  try {
    const { name, email } = req.body;
    await User.create({ name, email });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Failed to add user');
  }
});

// Add Group Form
router.get('/add-group', (req, res) => {
  res.render('add-group');
});

// Add Group Logic
router.post('/add-group', async (req, res) => {
  try {
    const { name, topic } = req.body;
    await Group.create({ name, topic });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Failed to add group');
  }
});

// Add Relationship Form  ✅ (Fixed to include counts safely)
router.get('/add', async (req, res) => {
  try {
    const users = await User.find();
    const groups = await Group.find();

    // Counts added so EJS won't throw errors
    const userCount = await User.countDocuments();
    const groupCount = await Group.countDocuments();
    const relationshipCount = await UserGroup.countDocuments();

    res.render('add-relationship', { 
      users, 
      groups, 
      userCount, 
      groupCount, 
      relationshipCount 
    });
  } catch (err) {
    res.status(500).send('Error loading add-relationship page');
  }
});

// Add Relationship Logic
router.post('/add', async (req, res) => {
  try {
    const { user_id, group_id, role } = req.body;
    await UserGroup.create({ user_id, group_id, role });
    res.redirect('/');
  } catch (err) {
    res.status(500).send('Failed to link user to group');
  }
});

module.exports = router;
