const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
    number: String,
    title: String,
    description: String,
    image: String,
    category: String
});

module.exports = mongoose.model('Activity', activitySchema);