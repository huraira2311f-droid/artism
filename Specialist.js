const mongoose = require('mongoose');

const specialistSchema = new mongoose.Schema({
    number: String,
    title: String,
    description: String,
    image: String
});

module.exports = mongoose.model('Specialist', specialistSchema);