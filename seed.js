const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => { console.error(err); process.exit(1); });

const PatientSchema = new mongoose.Schema({}, { strict: false });
const Patient = mongoose.model('Patient', PatientSchema, 'patients');

const DoctorSchema = new mongoose.Schema({}, { strict: false });
const Doctor = mongoose.model('Doctor', DoctorSchema, 'doctors');

const AppointmentSchema = new mongoose.Schema({}, { strict: false });
const Appointment = mongoose.model('Appointment', AppointmentSchema, 'appointments');

const BillSchema = new mongoose.Schema({}, { strict: false });
const Bill = mongoose.model('Bill', BillSchema, 'bills');

async function seed() {
    // Clear existing data
    await Patient.deleteMany({});
    await Doctor.deleteMany({});
    await Appointment.deleteMany({});
    await Bill.deleteMany({});
    console.log('Cleared existing data');

    // Insert Patients
    const patients = await Patient.insertMany([
        { name: "Ravi Kumar", age: 34, gender: "Male", blood_group: "O+", phone: "9876543210", address: "Chennai", created_at: "2024-01-10" },
        { name: "Priya Nair", age: 28, gender: "Female", blood_group: "A+", phone: "9876543211", address: "Bangalore", created_at: "2024-02-15" },
        { name: "Arjun Mehta", age: 45, gender: "Male", blood_group: "B+", phone: "9876543212", address: "Mumbai", created_at: "2024-03-20" },
        { name: "Sunita Sharma", age: 52, gender: "Female", blood_group: "AB+", phone: "9876543213", address: "Delhi", created_at: "2024-04-05" },
        { name: "Karan Patel", age: 22, gender: "Male", blood_group: "O-", phone: "9876543214", address: "Ahmedabad", created_at: "2024-04-18" },
        { name: "Deepa Iyer", age: 38, gender: "Female", blood_group: "B-", phone: "9876543215", address: "Hyderabad", created_at: "2024-05-01" },
        { name: "Mohammed Farouk", age: 60, gender: "Male", blood_group: "A-", phone: "9876543216", address: "Pune", created_at: "2024-05-10" },
        { name: "Ananya Singh", age: 19, gender: "Female", blood_group: "AB-", phone: "9876543217", address: "Kolkata", created_at: "2024-06-01" },
    ]);
    console.log(`${patients.length} patients seeded`);

    // Insert Doctors
    const doctors = await Doctor.insertMany([
        { name: "Dr. Ananya Sharma", specialty: "Cardiologist", phone: "9000000001", email: "ananya@hospital.com", experience: "12 years", created_at: "2023-06-01" },
        { name: "Dr. Vikram Rao", specialty: "Neurologist", phone: "9000000002", email: "vikram@hospital.com", experience: "8 years", created_at: "2023-07-01" },
        { name: "Dr. Meena Iyer", specialty: "Orthopedic", phone: "9000000003", email: "meena@hospital.com", experience: "15 years", created_at: "2023-08-01" },
        { name: "Dr. Rajesh Gupta", specialty: "Pulmonologist", phone: "9000000004", email: "rajesh@hospital.com", experience: "10 years", created_at: "2023-09-01" },
        { name: "Dr. Kavita Reddy", specialty: "Dermatologist", phone: "9000000005", email: "kavita@hospital.com", experience: "7 years", created_at: "2023-10-01" },
        { name: "Dr. Sanjay Mishra", specialty: "General Surgeon", phone: "9000000006", email: "sanjay@hospital.com", experience: "20 years", created_at: "2023-11-01" },
    ]);
    console.log(`${doctors.length} doctors seeded`);

    // Insert Appointments
    const appointments = await Appointment.insertMany([
        { patient_name: "Ravi Kumar", doctor_name: "Dr. Ananya Sharma", date: "2024-06-10", time: "10:00", reason: "Chest pain & ECG", status: "Completed" },
        { patient_name: "Priya Nair", doctor_name: "Dr. Vikram Rao", date: "2024-06-11", time: "11:30", reason: "Chronic Migraine", status: "Completed" },
        { patient_name: "Arjun Mehta", doctor_name: "Dr. Meena Iyer", date: "2024-06-12", time: "09:00", reason: "Knee Pain & Swelling", status: "Scheduled" },
        { patient_name: "Sunita Sharma", doctor_name: "Dr. Rajesh Gupta", date: "2024-06-14", time: "14:00", reason: "Shortness of Breath", status: "Scheduled" },
        { patient_name: "Karan Patel", doctor_name: "Dr. Kavita Reddy", date: "2024-06-15", time: "10:30", reason: "Skin Rash & Allergy", status: "Scheduled" },
        { patient_name: "Deepa Iyer", doctor_name: "Dr. Sanjay Mishra", date: "2024-06-16", time: "08:00", reason: "Appendix Surgery Follow-up", status: "Completed" },
        { patient_name: "Mohammed Farouk", doctor_name: "Dr. Ananya Sharma", date: "2024-06-18", time: "11:00", reason: "BP & Diabetes Check", status: "Scheduled" },
        { patient_name: "Ananya Singh", doctor_name: "Dr. Vikram Rao", date: "2024-06-20", time: "15:00", reason: "Headache & Vertigo", status: "Cancelled" },
    ]);
    console.log(`${appointments.length} appointments seeded`);

    // Insert Bills
    await Bill.insertMany([
        { patient_name: "Ravi Kumar", description: "Consultation + ECG", amount: 1500.00, status: "Paid", date: "2024-06-10" },
        { patient_name: "Priya Nair", description: "MRI Scan", amount: 4500.00, status: "Unpaid", date: "2024-06-11" },
        { patient_name: "Arjun Mehta", description: "X-Ray + Physiotherapy", amount: 2200.00, status: "Unpaid", date: "2024-06-12" },
        { patient_name: "Sunita Sharma", description: "Pulmonology Consultation", amount: 1200.00, status: "Paid", date: "2024-06-14" },
        { patient_name: "Karan Patel", description: "Dermatology + Patch Test", amount: 900.00, status: "Unpaid", date: "2024-06-15" },
        { patient_name: "Deepa Iyer", description: "Surgery + Ward (3 days)", amount: 25000.00, status: "Paid", date: "2024-06-16" },
        { patient_name: "Mohammed Farouk", description: "Cardiology + Blood Panel", amount: 3500.00, status: "Unpaid", date: "2024-06-18" },
        { patient_name: "Ananya Singh", description: "Neurology Consultation", amount: 800.00, status: "Paid", date: "2024-06-20" },
    ]);
    console.log('8 bills seeded');

    console.log('\n✅ All seed data inserted successfully!');
    mongoose.disconnect();
}

seed().catch(err => { console.error(err); mongoose.disconnect(); });
