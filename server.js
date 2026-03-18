require('dotenv').config();
const express = require('express');
const db = require('./models');

const app = express();

app.use(express.urlencoded({ extended: false }));

app.use('/', require('./routes/api'));

app.listen(process.env.PORT, function() {
  console.log('Server running on port 3000...');
});
