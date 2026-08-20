const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    title: String,
    subtitle: String,
    icon: String,
    type: { type: String, enum: ['guide', 'home_activity', 'advice', 'faq'] },
    link: String
});

module.exports = mongoose.model('Resource', resourceSchema);