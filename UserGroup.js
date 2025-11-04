const mongoose = require('mongoose');

const UserGroupSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  group_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Group' },
  role: String
});

module.exports = mongoose.model('UserGroup', UserGroupSchema);
