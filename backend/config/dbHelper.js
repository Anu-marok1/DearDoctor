const mongoose = require('mongoose');
const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Report = require('../models/Report');
const Payment = require('../models/Payment');
const Medicine = require('../models/Medicine');
const Order = require('../models/Order');
const Review = require('../models/Review');
const Notification = require('../models/Notification');
const bcrypt = require('bcryptjs');

const MEMORY_DB = {
  users: [
    {
      _id: '609c53648a803e05a8bf0001',
      name: 'Vaibhav Sharma',
      email: 'vaibhav@example.com',
      password: 'password123',
      phone: '+91 98765 43210',
      role: 'patient',
      gender: 'male',
      dob: new Date('1998-05-15'),
      bloodGroup: 'B+',
      address: 'Flat 4B, Green Park, Miyapur',
      city: 'Hyderabad',
      state: 'Telangana',
      verified: true
    },
    {
      _id: '609c53648a803e05a8bf0002',
      name: 'Dr. Priya Patel',
      email: 'priya@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00001',
      role: 'doctor',
      specialty: 'cardio',
      qualification: 'MBBS, MD (Cardiology)',
      experience: 12,
      fee: 800,
      clinic: 'HeartCare Clinic',
      city: 'Mumbai',
      rating: 4.8,
      reviews: 234,
      patients: 1890,
      online: true,
      verified: true,
      bio: 'Leading cardiologist with 12 years of experience in interventional cardiology and heart failure management.',
      languages: ['English', 'Hindi', 'Gujarati']
    },
    {
      _id: '609c53648a803e05a8bf0003',
      name: 'Dr. Arjun Mehta',
      email: 'arjun@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00002',
      role: 'doctor',
      specialty: 'ortho',
      qualification: 'MBBS, MS (Orthopedics)',
      experience: 15,
      fee: 1000,
      clinic: 'BoneWell Center',
      city: 'Delhi',
      rating: 4.7,
      reviews: 189,
      patients: 2100,
      online: true,
      verified: true,
      bio: 'Expert in joint replacement surgery and sports medicine with international training.',
      languages: ['English', 'Hindi']
    },
    {
      _id: '609c53648a803e05a8bf0004',
      name: 'Dr. Sneha Reddy',
      email: 'sneha@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00003',
      role: 'doctor',
      specialty: 'general',
      qualification: 'MBBS, DNB (Family Medicine)',
      experience: 8,
      fee: 500,
      clinic: 'CityMed Clinic',
      city: 'Hyderabad',
      rating: 4.9,
      reviews: 312,
      patients: 3400,
      online: true,
      verified: true,
      bio: 'Trusted family physician known for her patient-centric approach and preventive healthcare.',
      languages: ['English', 'Hindi', 'Telugu']
    },
    {
      _id: '609c53648a803e05a8bf0005',
      name: 'Dr. Vikram Malhotra',
      email: 'vikram@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00005',
      role: 'doctor',
      specialty: 'cardio',
      qualification: 'MBBS, MD, DM (Cardiology)',
      experience: 16,
      fee: 900,
      clinic: 'Malhotra Cardiology Centre',
      city: 'Bangalore',
      rating: 4.9,
      reviews: 142,
      patients: 2400,
      online: true,
      verified: true,
      bio: 'Distinguished cardiologist specializing in non-invasive imaging and preventive vascular care.',
      languages: ['English', 'Hindi', 'Kannada']
    },
    {
      _id: '609c53648a803e05a8bf0006',
      name: 'Dr. Anjali Deshmukh',
      email: 'anjali@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00006',
      role: 'doctor',
      specialty: 'pedia',
      qualification: 'MBBS, DCH, MD (Pediatrics)',
      experience: 14,
      fee: 750,
      clinic: 'Lotus Children Clinic',
      city: 'Hyderabad',
      rating: 4.8,
      reviews: 205,
      patients: 3100,
      online: true,
      verified: true,
      bio: 'Senior pediatrician specializing in neonatal intensive care and child nutrition guidance.',
      languages: ['English', 'Telugu', 'Marathi']
    },
    {
      _id: '609c53648a803e05a8bf0007',
      name: 'Dr. Amit Banerjee',
      email: 'amit@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00007',
      role: 'doctor',
      specialty: 'general',
      qualification: 'MBBS, MD (Medicine)',
      experience: 18,
      fee: 400,
      clinic: 'People Care Clinic',
      city: 'Kolkata',
      rating: 4.7,
      reviews: 190,
      patients: 5400,
      online: true,
      verified: true,
      bio: 'Respected general physician dedicated to primary care and lifestyle disease counselling.',
      languages: ['English', 'Bengali', 'Hindi']
    },
    {
      _id: '609c53648a803e05a8bf0008',
      name: 'Dr. Sunita Krishnan',
      email: 'sunita@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00008',
      role: 'doctor',
      specialty: 'gastro',
      qualification: 'MBBS, DM (Gastroenterology)',
      experience: 10,
      fee: 950,
      clinic: 'GastroHealth Diagnostic',
      city: 'Chennai',
      rating: 4.8,
      reviews: 118,
      patients: 1400,
      online: true,
      verified: true,
      bio: 'Focused gastroenterologist with extensive training in hepatology and therapeutic endoscopy.',
      languages: ['English', 'Tamil', 'Malayalam']
    },
    {
      _id: '609c53648a803e05a8bf0009',
      name: 'Dr. Sandeep Dixit',
      email: 'sandeep@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00009',
      role: 'doctor',
      specialty: 'ortho',
      qualification: 'MBBS, MS (Orthopedics)',
      experience: 13,
      fee: 850,
      clinic: 'Dixit Ortho Clinic',
      city: 'Delhi',
      rating: 4.7,
      reviews: 154,
      patients: 2200,
      online: true,
      verified: true,
      bio: 'Experienced orthopedic surgeon specializing in knee and hip arthroplasty.',
      languages: ['English', 'Hindi', 'Punjabi']
    },
    {
      _id: '609c53648a803e05a8bf0010',
      name: 'Dr. Rajesh Khanna',
      email: 'rajesh@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00010',
      role: 'doctor',
      specialty: 'derma',
      qualification: 'MBBS, MD (Dermatology)',
      experience: 11,
      fee: 750,
      clinic: 'ClearSkin Dermatology',
      city: 'Mumbai',
      rating: 4.8,
      reviews: 198,
      patients: 2900,
      online: true,
      verified: true,
      bio: 'Dermatologist focused on chronic skin condition management and advanced laser skin rejuvenation.',
      languages: ['English', 'Hindi', 'Marathi']
    },
    {
      _id: '609c53648a803e05a8bf0011',
      name: 'Dr. Kavitha Rao',
      email: 'kavitharao@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00015',
      role: 'doctor',
      specialty: 'eye',
      qualification: 'MBBS, MS (Ophthalmology)',
      experience: 12,
      fee: 600,
      clinic: 'Netra Eye Care',
      city: 'Chennai',
      rating: 4.6,
      reviews: 142,
      patients: 2100,
      online: true,
      verified: true,
      bio: 'Expert in diagnosing corneal disorders, glaucoma management, and computerized vision test guidance.',
      languages: ['English', 'Tamil', 'Telugu']
    },
    {
      _id: '609c53648a803e05a8bf0012',
      name: 'Dr. Harish Salve',
      email: 'harish@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00016',
      role: 'doctor',
      specialty: 'ent',
      qualification: 'MBBS, MS (ENT)',
      experience: 15,
      fee: 700,
      clinic: 'Hyderabad ENT & Sinus Center',
      city: 'Hyderabad',
      rating: 4.9,
      reviews: 215,
      patients: 3600,
      online: true,
      verified: true,
      bio: 'Distinguished otorhinolaryngologist specializing in micro-ear surgery and sinus headache solutions.',
      languages: ['English', 'Hindi', 'Telugu']
    },
    {
      _id: '609c53648a803e05a8bf0013',
      name: 'Dr. Meenakshi Iyer',
      email: 'meenakshi@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00017',
      role: 'doctor',
      specialty: 'neuro',
      qualification: 'MBBS, DM (Neurology)',
      experience: 9,
      fee: 1100,
      clinic: 'NeuroLife Hospital',
      city: 'Pune',
      rating: 4.8,
      reviews: 110,
      patients: 1150,
      online: true,
      verified: true,
      bio: 'Skilled neurologist specializing in headache disorders, neuromuscular conditions, and sleep clinic logs.',
      languages: ['English', 'Marathi', 'Tamil']
    },
    {
      _id: '609c53648a803e05a8bf0014',
      name: 'Dr. Suresh Pillai',
      email: 'suresh@deardoctor.com',
      password: 'password123',
      phone: '+91 98760 00018',
      role: 'doctor',
      specialty: 'dental',
      qualification: 'BDS, MDS (Dentistry)',
      experience: 8,
      fee: 500,
      clinic: 'Pillai Family Dental Care',
      city: 'Bangalore',
      rating: 4.7,
      reviews: 98,
      patients: 1100,
      online: true,
      verified: true,
      bio: 'Gentle dentist specializing in root canal therapy, crowns, bridges, and child dental health.',
      languages: ['English', 'Kannada', 'Malayalam']
    }
  ],
  appointments: [
    {
      _id: '609c53648a803e05a8bf0101',
      patientId: '609c53648a803e05a8bf0001',
      doctorId: '609c53648a803e05a8bf0004',
      date: '2026-07-20',
      time: '10:30',
      type: 'in-person',
      status: 'confirmed',
      symptoms: 'Fever and body ache for 3 days',
      clinic: 'CityMed Clinic'
    }
  ],
  prescriptions: [
    {
      _id: '609c53648a803e05a8bf0201',
      aptId: '609c53648a803e05a8bf0101',
      patientId: '609c53648a803e05a8bf0001',
      doctorId: '609c53648a803e05a8bf0004',
      doctorName: 'Dr. Sneha Reddy',
      specialty: 'General Physician',
      diagnosis: 'Mild seasonal influenza',
      medicines: [
        { name: 'Paracetamol 500mg', dosage: '1 tablet', freq: 'Thrice daily', duration: '3 days', instructions: 'After meals' },
        { name: 'Cetirizine 10mg', dosage: '1 tablet', freq: 'Once daily', duration: '5 days', instructions: 'At bedtime' }
      ],
      instructions: 'Take complete rest. Drink warm liquids.',
      followUp: '2026-07-25',
      date: '2026-07-20'
    }
  ],
  reports: [
    {
      _id: '609c53648a803e05a8bf0301',
      patientId: '609c53648a803e05a8bf0001',
      type: 'blood_test',
      name: 'Complete Blood Count (CBC)',
      lab: 'SRL Diagnostics',
      date: '2026-07-08',
      notes: 'All values normal'
    }
  ],
  payments: [
    {
      _id: '609c53648a803e05a8bf0401',
      patientId: '609c53648a803e05a8bf0001',
      type: 'appointment',
      desc: 'Consultation — Dr. Sneha Reddy',
      amount: 500,
      method: 'UPI',
      status: 'success',
      txn: 'TXN2026072000123',
      date: '2026-07-20'
    }
  ],
  medicines: [
    { _id: '609c53648a803e05a8bf0501', name: 'Aspirin 75mg', mfg: 'Bayer', price: 45, pack: 'Strip of 15 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
    { _id: '609c53648a803e05a8bf0502', name: 'Cetirizine 10mg', mfg: 'Cipla', price: 32, pack: 'Strip of 10 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
    { _id: '609c53648a803e05a8bf0503', name: 'Paracetamol 500mg', mfg: 'GSK', price: 18, pack: 'Strip of 15 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
    { _id: '609c53648a803e05a8bf0504', name: 'Amoxicillin 500mg', mfg: 'Ranbaxy', price: 85, pack: 'Strip of 10 capsules', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
    { _id: '609c53648a803e05a8bf0505', name: 'Omeprazole 20mg', mfg: 'Sun Pharma', price: 62, pack: 'Strip of 10 capsules', rx: false, stock: true, icon: '💊', image: 'images/pill_bottle.png' },
    { _id: '609c53648a803e05a8bf0506', name: 'Calamine Lotion 100ml', mfg: 'Lacto Calamine', price: 120, pack: '1 Bottle', rx: false, stock: true, icon: '🧴', image: 'images/lotion_bottle.png' },
    { _id: '609c53648a803e05a8bf0507', name: 'Ibuprofen 400mg', mfg: 'Abbott', price: 28, pack: 'Strip of 10 tablets', rx: false, stock: false, icon: '💊', image: 'images/tablet_strip.png' },
    { _id: '609c53648a803e05a8bf0508', name: 'Glucosamine 1500mg', mfg: 'Inlife', price: 450, pack: 'Bottle of 60 tablets', rx: false, stock: true, icon: '💊', image: 'images/pill_bottle.png' }
  ],
  orders: [],
  reviews: [
    {
      _id: '609c53648a803e05a8bf0601',
      docId: '609c53648a803e05a8bf0004',
      patientName: 'Vaibhav S.',
      rating: 5,
      comment: 'Dr. Sneha is incredibly thorough and caring. Highly recommended!',
      anon: false,
      flagged: false,
      date: '2026-07-10'
    }
  ],
  notifications: [
    {
      _id: '609c53648a803e05a8bf0701',
      patientId: '609c53648a803e05a8bf0001',
      type: 'reminder',
      title: 'Appointment Tomorrow',
      msg: 'Your appointment with Dr. Sneha Reddy is tomorrow at 10:30 AM',
      icon: '📅',
      read: false,
      time: '2 hours ago'
    }
  ],
  rooms: []
};

const isDbConnected = () => mongoose.connection.readyState === 1;

const dbHelper = {
  findUserByEmail: async (email) => {
    if (isDbConnected()) {
      return await User.findOne({ email });
    }
    return MEMORY_DB.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  },

  findUserById: async (id) => {
    if (isDbConnected()) {
      return await User.findById(id).select('-password');
    }
    const user = MEMORY_DB.users.find(u => u._id.toString() === id.toString());
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  },

  createUser: async (userData) => {
    if (isDbConnected()) {
      const user = new User(userData);
      return await user.save();
    }
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(userData.password, salt);
    const newUser = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...userData,
      password: passwordHash,
      verified: true
    };
    MEMORY_DB.users.push(newUser);
    return newUser;
  },

  updateUserProfile: async (id, profileData) => {
    if (isDbConnected()) {
      return await User.findByIdAndUpdate(id, { $set: profileData }, { new: true });
    }
    const user = MEMORY_DB.users.find(u => u._id.toString() === id.toString());
    if (user) {
      Object.assign(user, profileData);
    }
    return user;
  },

  updateUserPassword: async (id, newPassword) => {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    if (isDbConnected()) {
      return await User.findByIdAndUpdate(id, { $set: { password: passwordHash } }, { new: true });
    }
    const user = MEMORY_DB.users.find(u => u._id.toString() === id.toString());
    if (user) {
      user.password = passwordHash;
    }
    return true;
  },

  deleteUserAccount: async (id) => {
    if (isDbConnected()) {
      return await User.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.users.findIndex(u => u._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.users.splice(index, 1);
      return true;
    }
    return false;
  },

  findDoctors: async (filters) => {
    if (isDbConnected()) {
      return await User.find({ role: 'doctor', verified: true, ...filters }).select('-password');
    }
    let docs = MEMORY_DB.users.filter(u => u.role === 'doctor');
    if (filters.specialty) {
      docs = docs.filter(d => d.specialty === filters.specialty);
    }
    if (filters.city) {
      docs = docs.filter(d => d.city === filters.city);
    }
    return docs;
  },

  updateDoctorVerification: async (id, status) => {
    if (isDbConnected()) {
      return await User.findByIdAndUpdate(id, { $set: { verified: status } }, { new: true });
    }
    const doc = MEMORY_DB.users.find(u => u._id.toString() === id.toString());
    if (doc) {
      doc.verified = status;
    }
    return doc;
  },

  findAppointments: async (query) => {
    if (isDbConnected()) {
      return await Appointment.find(query).sort({ date: -1, time: -1 });
    }
    let apts = [...MEMORY_DB.appointments];
    if (query.patientId) {
      apts = apts.filter(a => a.patientId.toString() === query.patientId.toString());
    } else if (query.doctorId) {
      apts = apts.filter(a => a.doctorId.toString() === query.doctorId.toString());
    }
    return apts;
  },

  findAppointmentById: async (id) => {
    if (isDbConnected()) {
      return await Appointment.findById(id);
    }
    return MEMORY_DB.appointments.find(a => a._id.toString() === id.toString());
  },

  createAppointment: async (aptData) => {
    if (isDbConnected()) {
      const apt = new Appointment(aptData);
      return await apt.save();
    }
    const newApt = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...aptData,
      status: 'confirmed'
    };
    MEMORY_DB.appointments.unshift(newApt);
    return newApt;
  },

  deleteAppointment: async (id) => {
    if (isDbConnected()) {
      return await Appointment.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.appointments.findIndex(a => a._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.appointments.splice(index, 1);
      return true;
    }
    return false;
  },

  findPrescriptions: async (query) => {
    if (isDbConnected()) {
      return await Prescription.find(query).sort({ createdAt: -1 });
    }
    let rxs = [...MEMORY_DB.prescriptions];
    if (query.patientId) {
      rxs = rxs.filter(r => r.patientId.toString() === query.patientId.toString());
    } else if (query.doctorId) {
      rxs = rxs.filter(r => r.doctorId.toString() === query.doctorId.toString());
    }
    return rxs;
  },

  findPrescriptionById: async (id) => {
    if (isDbConnected()) {
      return await Prescription.findById(id);
    }
    return MEMORY_DB.prescriptions.find(r => r._id.toString() === id.toString());
  },

  createPrescription: async (rxData) => {
    if (isDbConnected()) {
      const rx = new Prescription(rxData);
      return await rx.save();
    }
    const newRx = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...rxData,
      date: new Date().toISOString().split('T')[0]
    };
    MEMORY_DB.prescriptions.unshift(newRx);
    return newRx;
  },

  updatePrescription: async (id, updateData) => {
    if (isDbConnected()) {
      return await Prescription.findByIdAndUpdate(id, { $set: updateData }, { new: true });
    }
    const rx = MEMORY_DB.prescriptions.find(r => r._id.toString() === id.toString());
    if (rx) {
      Object.assign(rx, updateData);
    }
    return rx;
  },

  deletePrescription: async (id) => {
    if (isDbConnected()) {
      return await Prescription.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.prescriptions.findIndex(r => r._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.prescriptions.splice(index, 1);
      return true;
    }
    return false;
  },

  findReports: async (patientId) => {
    if (isDbConnected()) {
      return await Report.find({ patientId }).sort({ date: -1 });
    }
    return MEMORY_DB.reports.filter(r => r.patientId.toString() === patientId.toString());
  },

  findReportById: async (id) => {
    if (isDbConnected()) {
      return await Report.findById(id);
    }
    return MEMORY_DB.reports.find(r => r._id.toString() === id.toString());
  },

  createReport: async (reportData) => {
    if (isDbConnected()) {
      const report = new Report(reportData);
      return await report.save();
    }
    const newReport = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...reportData
    };
    MEMORY_DB.reports.unshift(newReport);
    return newReport;
  },

  updateReport: async (id, updateData) => {
    if (isDbConnected()) {
      return await Report.findByIdAndUpdate(id, { $set: updateData }, { new: true });
    }
    const rep = MEMORY_DB.reports.find(r => r._id.toString() === id.toString());
    if (rep) {
      Object.assign(rep, updateData);
    }
    return rep;
  },

  deleteReport: async (id) => {
    if (isDbConnected()) {
      return await Report.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.reports.findIndex(r => r._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.reports.splice(index, 1);
      return true;
    }
    return false;
  },

  findPayments: async (patientId) => {
    if (isDbConnected()) {
      return await Payment.find({ patientId }).sort({ date: -1 });
    }
    return MEMORY_DB.payments.filter(p => p.patientId.toString() === patientId.toString());
  },

  findPaymentById: async (id) => {
    if (isDbConnected()) {
      return await Payment.findById(id);
    }
    return MEMORY_DB.payments.find(p => p._id.toString() === id.toString());
  },

  createPayment: async (paymentData) => {
    if (isDbConnected()) {
      const payment = new Payment(paymentData);
      return await payment.save();
    }
    const newPayment = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...paymentData
    };
    MEMORY_DB.payments.unshift(newPayment);
    return newPayment;
  },

  updatePaymentRefund: async (id) => {
    if (isDbConnected()) {
      return await Payment.findByIdAndUpdate(id, { $set: { status: 'refunded' } }, { new: true });
    }
    const pay = MEMORY_DB.payments.find(p => p._id.toString() === id.toString());
    if (pay) {
      pay.status = 'refunded';
    }
    return pay;
  },

  findMedicines: async () => {
    if (isDbConnected()) {
      return await Medicine.find({});
    }
    return MEMORY_DB.medicines;
  },

  findMedicineById: async (id) => {
    if (isDbConnected()) {
      return await Medicine.findById(id);
    }
    return MEMORY_DB.medicines.find(m => m._id.toString() === id.toString());
  },

  createMedicine: async (medData) => {
    if (isDbConnected()) {
      const med = new Medicine(medData);
      return await med.save();
    }
    const newMed = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...medData
    };
    MEMORY_DB.medicines.push(newMed);
    return newMed;
  },

  updateMedicine: async (id, medData) => {
    if (isDbConnected()) {
      return await Medicine.findByIdAndUpdate(id, { $set: medData }, { new: true });
    }
    const med = MEMORY_DB.medicines.find(m => m._id.toString() === id.toString());
    if (med) {
      Object.assign(med, medData);
    }
    return med;
  },

  deleteMedicine: async (id) => {
    if (isDbConnected()) {
      return await Medicine.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.medicines.findIndex(m => m._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.medicines.splice(index, 1);
      return true;
    }
    return false;
  },

  findOrders: async (patientId) => {
    if (isDbConnected()) {
      return await Order.find({ patientId }).sort({ createdAt: -1 });
    }
    return MEMORY_DB.orders.filter(o => o.patientId.toString() === patientId.toString());
  },

  createOrder: async (orderData) => {
    if (isDbConnected()) {
      const order = new Order(orderData);
      return await order.save();
    }
    const newOrder = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...orderData
    };
    MEMORY_DB.orders.unshift(newOrder);
    return newOrder;
  },

  findReviewsByDoc: async (docId) => {
    if (isDbConnected()) {
      return await Review.find({ docId, flagged: false }).sort({ date: -1 });
    }
    return MEMORY_DB.reviews.filter(r => r.docId.toString() === docId.toString() && !r.flagged);
  },

  findFlaggedReviews: async () => {
    if (isDbConnected()) {
      return await Review.find({ flagged: true });
    }
    return MEMORY_DB.reviews.filter(r => r.flagged);
  },

  createReview: async (reviewData) => {
    if (isDbConnected()) {
      const review = new Review(reviewData);
      return await review.save();
    }
    const newReview = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...reviewData,
      flagged: false
    };
    MEMORY_DB.reviews.unshift(newReview);
    return newReview;
  },

  updateReviewApprove: async (reviewId) => {
    if (isDbConnected()) {
      return await Review.findByIdAndUpdate(reviewId, { $set: { flagged: false } }, { new: true });
    }
    const rev = MEMORY_DB.reviews.find(r => r._id.toString() === reviewId.toString());
    if (rev) {
      rev.flagged = false;
    }
    return rev;
  },

  deleteReview: async (reviewId) => {
    if (isDbConnected()) {
      return await Review.findByIdAndDelete(reviewId);
    }
    const index = MEMORY_DB.reviews.findIndex(r => r._id.toString() === reviewId.toString());
    if (index !== -1) {
      MEMORY_DB.reviews.splice(index, 1);
      return true;
    }
    return false;
  },

  findNotifications: async (patientId) => {
    if (isDbConnected()) {
      return await Notification.find({ patientId }).sort({ createdAt: -1 });
    }
    return MEMORY_DB.notifications.filter(n => n.patientId.toString() === patientId.toString());
  },

  createNotification: async (notifData) => {
    if (isDbConnected()) {
      const notif = new Notification(notifData);
      return await notif.save();
    }
    const newNotif = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...notifData,
      read: false
    };
    MEMORY_DB.notifications.unshift(newNotif);
    return newNotif;
  },

  updateNotificationsMarkAllRead: async (patientId) => {
    if (isDbConnected()) {
      return await Notification.updateMany({ patientId }, { $set: { read: true } });
    }
    MEMORY_DB.notifications.forEach(n => {
      if (n.patientId.toString() === patientId.toString()) {
        n.read = true;
      }
    });
    return true;
  },

  deleteNotification: async (id) => {
    if (isDbConnected()) {
      return await Notification.findByIdAndDelete(id);
    }
    const index = MEMORY_DB.notifications.findIndex(n => n._id.toString() === id.toString());
    if (index !== -1) {
      MEMORY_DB.notifications.splice(index, 1);
      return true;
    }
    return false;
  },

  createTeleRoom: async (roomData) => {
    const room = {
      _id: new mongoose.Types.ObjectId().toString(),
      ...roomData,
      active: true,
      date: new Date().toISOString().split('T')[0]
    };
    MEMORY_DB.rooms.unshift(room);
    return room;
  },

  findTeleRooms: async () => {
    return MEMORY_DB.rooms;
  }
};

module.exports = dbHelper;
