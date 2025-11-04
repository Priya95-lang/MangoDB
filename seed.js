const mongoose = require('mongoose');
const User = require('./models/User');
const Group = require('./models/Group');
const UserGroup = require('./models/UserGroup');

mongoose.connect('mongodb://localhost:27017/highCardDemo', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

async function seed() {
  await User.deleteMany({});
  await Group.deleteMany({});
  await UserGroup.deleteMany({});

  const users = await User.insertMany([
    { name: 'Priya', email: 'priya@example.com' },
    { name: 'Arjun', email: 'arjun@example.com' },
    { name: 'Meera', email: 'meera@example.com' },
    {name: 'Akila',  email:'akila@example.com'}
  ]);

  const groups = await Group.insertMany([
    { name: 'Hackathon Team', topic: 'Smart India Hackathon' },
    { name: 'AI Club', topic: 'Machine Learning' },
    { name: 'Arts Club', topic: 'Culture activities' }
  ]);

  await UserGroup.insertMany([
    { user_id: users[0]._id, group_id: groups[0]._id, role: 'admin' },
    { user_id: users[1]._id, group_id: groups[0]._id, role: 'member' },
    { user_id: users[2]._id, group_id: groups[1]._id, role: 'moderator' },
    { user_id: users[3]._id, group_id: groups[2]._id, role: 'coordinator' }
  ]);

  console.log(' Seeded successfully!');
  mongoose.disconnect();
}

seed();
