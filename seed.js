const mongoose = require('mongoose');

const MONGO_URI = 'mongodb+srv://admin:Admin12345@cluster0.jw6ytcm.mongodb.net/autismcare?retryWrites=true&w=majority';

const Specialist = mongoose.models.Specialist || mongoose.model('Specialist', new mongoose.Schema({
    number: String,
    title: String,
    description: String,
    image: String
}));

const CommunicationCard = mongoose.models.CommunicationCard || mongoose.model('CommunicationCard', new mongoose.Schema({
    title: String,
    image: String
}));

const seedData = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to Atlas for seeding...");

        await Specialist.deleteMany({});
        await CommunicationCard.deleteMany({});

        await Specialist.insertMany([
            { number: "01", title: "Pediatrician", description: "Child health and developmental care.", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" },
            { number: "02", title: "Speech Therapist", description: "Communication and language development.", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" }
        ]);

        await CommunicationCard.insertMany([
            { title: "I Want", image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=400&q=80" },
            { title: "I Need", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=400&q=80" },
            { title: "Help", image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=400&q=80" }
        ]);

        console.log("------------------------------------");
        console.log("Data Seeded Successfully!");
        console.log("------------------------------------");
        process.exit(0);
    } catch (err) {
        console.error("Seeding Error:", err.message);
        process.exit(1);
    }
};

seedData();