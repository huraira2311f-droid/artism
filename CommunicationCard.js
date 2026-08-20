const mongoose = require('mongoose');

const communicationCardSchema = new mongoose.Schema({
    title: String,
    image: String,
    audioUrl: String
});

module.exports = mongoose.model('CommunicationCard', communicationCardSchema);