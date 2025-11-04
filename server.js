

const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/highCardDemo', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Register models
require('./models/User');
require('./models/Group');
require('./models/UserGroup');
require('./models/Fump'); // ✅ Register the Fump model

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Routes
const indexRouter = require('./routes/index'); // Optional
const dashboardRouter = require('./routes/dashboard'); // ✅ Dashboard route
app.use('/', indexRouter); // Optional
app.use('/dashboard', dashboardRouter); // ✅ Register dashboard route

// Start server
app.listen(3000, () => {
  console.log('✅ Server running on http://localhost:3000');
});
