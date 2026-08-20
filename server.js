const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// CORRECTED MONGO_URI (SRV Connection String)
const MONGO_URI = 'mongodb+srv://admin:Admin12345@cluster0.jw6ytcm.mongodb.net/autismcare?retryWrites=true&w=majority';

// Connection Options
mongoose.connect(MONGO_URI)
.then(() => {
    console.log("------------------------------------");
    console.log("MongoDB Atlas Connected Successfully!");
    console.log("------------------------------------");
})
.catch(err => {
    console.log("------------------------------------");
    console.error("MongoDB Atlas Connection Error:", err.message);
    console.log("------------------------------------");
});

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    specialist: { type: String, required: true },
    date: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const Appointment = mongoose.models.Appointment || mongoose.model('Appointment', appointmentSchema);

// POST Endpoint
app.post('/api/appointments', async (req, res) => {
    try {
        console.log("Incoming Data:", req.body);
        const { name, email, phone, specialist, date } = req.body;

        if (!name || !email || !phone || !specialist || !date) {
            return res.status(400).json({ success: false, error: "Tammam fields fill karein!" });
        }

        const newAppointment = new Appointment({ name, email, phone, specialist, date });
        await newAppointment.save();

        console.log("Saved to MongoDB Atlas!");
        return res.status(201).json({ success: true, message: "Appointment booked successfully!" });
    } catch (err) {
        console.error("Save Error:", err.message);
        return res.status(500).json({ success: false, error: err.message });
    }
});

// Server Start
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});