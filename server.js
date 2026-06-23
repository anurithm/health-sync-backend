const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://<username>:<password>@cluster0.mongodb.net/hospital?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

// Define Schemas
const PatientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    blood_group: String,
    phone: String,
    address: String,
    created_at: String
}, { versionKey: false });
const Patient = mongoose.model('Patient', PatientSchema, 'patients');

const DoctorSchema = new mongoose.Schema({
    name: String,
    specialty: String,
    phone: String,
    email: String,
    experience: String,
    created_at: String
}, { versionKey: false });
const Doctor = mongoose.model('Doctor', DoctorSchema, 'doctors');

const AppointmentSchema = new mongoose.Schema({
    patient_name: String,
    doctor_name: String,
    date: String,
    time: String,
    reason: String,
    status: String
}, { versionKey: false });
const Appointment = mongoose.model('Appointment', AppointmentSchema, 'appointments');

const BillSchema = new mongoose.Schema({
    patient_name: String,
    description: String,
    amount: Number,
    status: String,
    date: String
}, { versionKey: false });
const Bill = mongoose.model('Bill', BillSchema, 'bills');

// Dashboard routes
app.get('/api/dashboard', async (req, res) => {
    try {
        const patients = await Patient.countDocuments();
        const doctors = await Doctor.countDocuments();
        const appointments = await Appointment.countDocuments();
        const pending_bills = await Bill.countDocuments({ status: "Unpaid" });
        const recent_appointments = await Appointment.find().sort({ date: -1 }).limit(5);

        res.json({
            stats: { patients, doctors, appointments, pending_bills },
            recent_appointments
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// CRUD for Patients
app.get('/api/patients', async (req, res) => {
    const data = await Patient.find();
    res.json(data);
});
app.post('/api/patients', async (req, res) => {
    const patient = new Patient({ ...req.body, created_at: new Date().toISOString().split('T')[0] });
    await patient.save();
    res.json(patient);
});
app.put('/api/patients/:id', async (req, res) => {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(patient);
});
app.delete('/api/patients/:id', async (req, res) => {
    await Patient.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

// CRUD for Doctors
app.get('/api/doctors', async (req, res) => {
    const data = await Doctor.find();
    res.json(data);
});
app.post('/api/doctors', async (req, res) => {
    const doc = new Doctor({ ...req.body, created_at: new Date().toISOString().split('T')[0] });
    await doc.save();
    res.json(doc);
});
app.put('/api/doctors/:id', async (req, res) => {
    const doc = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(doc);
});
app.delete('/api/doctors/:id', async (req, res) => {
    await Doctor.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

// CRUD for Appointments
app.get('/api/appointments', async (req, res) => {
    const data = await Appointment.find().sort({ date: -1 });
    res.json(data);
});
app.post('/api/appointments', async (req, res) => {
    const appt = new Appointment(req.body);
    await appt.save();
    res.json(appt);
});
app.put('/api/appointments/:id', async (req, res) => {
    const appt = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(appt);
});
app.delete('/api/appointments/:id', async (req, res) => {
    await Appointment.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

// CRUD for Bills
app.get('/api/bills', async (req, res) => {
    const filter = req.query.status && req.query.status !== "All" ? { status: req.query.status } : {};
    const data = await Bill.find(filter).sort({ date: -1 });
    res.json(data);
});
app.post('/api/bills', async (req, res) => {
    const bill = new Bill({ ...req.body, date: new Date().toISOString().split('T')[0] });
    await bill.save();
    res.json(bill);
});
app.put('/api/bills/:id', async (req, res) => {
    const bill = await Bill.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bill);
});
app.delete('/api/bills/:id', async (req, res) => {
    await Bill.findByIdAndDelete(req.params.id);
    res.status(204).send();
});

// Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
