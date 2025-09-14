const mongoose = require('mongoose');
require("dotenv").config({ silent: true });

const mongo_url = process.env.MONGO_URL || 'mongodb://localhost:27017/auth-db';
mongoose.connect(mongo_url)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.err('Error connecting to MongoDB:', error);
});