const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Report = require('../models/Report');
const Payment = require('../models/Payment');
const Medicine = require('../models/Medicine');
const Review = require('../models/Review');
const Notification = require('../models/Notification');
const Order = require('../models/Order');

const seedData = async () => {
  try {
    let patient = await User.findOne({ email: 'vaibhav@example.com' });
    if (!patient) {
      patient = new User({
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
      });
      await patient.save();
      console.log('Seed: Patient user created successfully.');
    }

    const doctorsCount = await User.countDocuments({ role: 'doctor' });
    if (doctorsCount === 0) {
      const mockDoctors = [
        {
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
          name: 'Dr. Karan Joshi',
          email: 'karan@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00004',
          role: 'doctor',
          specialty: 'neuro',
          qualification: 'MBBS, DM (Neurology)',
          experience: 10,
          fee: 1200,
          clinic: 'NeuroCare Hospital',
          city: 'Bangalore',
          rating: 4.6,
          reviews: 156,
          patients: 1200,
          online: false,
          verified: true,
          bio: 'Specialist in epilepsy, stroke, and neurodegenerative disorders.',
          languages: ['English', 'Hindi', 'Kannada']
        },
        {
          name: 'Dr. Meera Nair',
          email: 'meera@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00005',
          role: 'doctor',
          specialty: 'derma',
          qualification: 'MBBS, MD (Dermatology)',
          experience: 7,
          fee: 700,
          clinic: 'SkinGlow Dermatology',
          city: 'Chennai',
          rating: 4.8,
          reviews: 278,
          patients: 2800,
          online: true,
          verified: true,
          bio: 'Expert in cosmetic dermatology, acne treatment, and laser procedures.',
          languages: ['English', 'Tamil', 'Malayalam']
        },
        {
          name: 'Dr. Rahul Kumar',
          email: 'rahul@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00006',
          role: 'doctor',
          specialty: 'pedia',
          qualification: 'MBBS, MD (Pediatrics)',
          experience: 9,
          fee: 600,
          clinic: 'KidsCare Clinic',
          city: 'Pune',
          rating: 4.9,
          reviews: 345,
          patients: 4200,
          online: true,
          verified: true,
          bio: 'Passionate about child health and developmental pediatrics.',
          languages: ['English', 'Hindi', 'Marathi']
        },
        {
          name: 'Dr. Vikram Malhotra',
          email: 'vikram@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00011',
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
          name: 'Dr. Anjali Deshmukh',
          email: 'anjali@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00012',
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
          name: 'Dr. Amit Banerjee',
          email: 'amit@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00013',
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
          name: 'Dr. Sunita Krishnan',
          email: 'sunita@deardoctor.com',
          password: 'password123',
          phone: '+91 98760 00014',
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
      ];

      for (const doc of mockDoctors) {
        const newDoc = new User(doc);
        await newDoc.save();
      }
      console.log('Seed: Doctor users created.');
    }

    const aptCount = await Appointment.countDocuments();
    if (aptCount === 0) {
      const docGeneral = await User.findOne({ email: 'sneha@deardoctor.com' });
      const docOrtho = await User.findOne({ email: 'arjun@deardoctor.com' });
      const docDerma = await User.findOne({ email: 'meera@deardoctor.com' });

      const apt1 = await Appointment.create({
        patientId: patient._id,
        doctorId: docGeneral._id,
        date: '2026-07-20',
        time: '10:30',
        type: 'in-person',
        status: 'confirmed',
        symptoms: 'Fever and body ache for 3 days',
        clinic: docGeneral.clinic
      });

      const apt2 = await Appointment.create({
        patientId: patient._id,
        doctorId: docDerma._id,
        date: '2026-07-10',
        time: '11:00',
        type: 'in-person',
        status: 'completed',
        symptoms: 'Skin rash on arms',
        clinic: docDerma.clinic
      });

      const apt3 = await Appointment.create({
        patientId: patient._id,
        doctorId: docOrtho._id,
        date: '2026-06-28',
        time: '16:00',
        type: 'in-person',
        status: 'completed',
        symptoms: 'Knee pain while walking',
        clinic: docOrtho.clinic
      });

      console.log('Seed: Appointments created.');

      await Prescription.create({
        aptId: apt2._id,
        doctorId: docDerma._id,
        doctorName: docDerma.name,
        specialty: 'Dermatology',
        diagnosis: 'Contact Dermatitis — mild allergic reaction',
        medicines: [
          { name: 'Cetirizine 10mg', dosage: '1 tablet', freq: 'Once daily', duration: '7 days', instructions: 'After dinner' },
          { name: 'Calamine Lotion', dosage: 'Apply thin layer', freq: 'Twice daily', duration: '14 days', instructions: 'On affected areas' }
        ],
        instructions: 'Avoid hot water baths. Wear cotton clothes.',
        followUp: '2026-07-24',
        date: '2026-07-10'
      });

      await Prescription.create({
        aptId: apt3._id,
        doctorId: docOrtho._id,
        doctorName: docOrtho.name,
        specialty: 'Orthopedics',
        diagnosis: 'Patellofemoral Pain Syndrome — mild',
        medicines: [
          { name: 'Ibuprofen 400mg', dosage: '1 tablet', freq: 'Twice daily', duration: '10 days', instructions: 'After meals' },
          { name: 'Glucosamine 1500mg', dosage: '1 tablet', freq: 'Once daily', duration: '30 days', instructions: 'With breakfast' }
        ],
        instructions: 'Do knee strengthening exercises. Avoid squats and stairs.',
        followUp: '2026-07-28',
        date: '2026-06-28'
      });

      console.log('Seed: Prescriptions created.');

      await Report.create({
        patientId: patient._id,
        type: 'blood_test',
        name: 'Complete Blood Count (CBC)',
        lab: 'SRL Diagnostics',
        date: '2026-07-08',
        notes: 'All values normal'
      });

      await Report.create({
        patientId: patient._id,
        type: 'xray',
        name: 'Knee X-Ray (Both)',
        lab: 'Vijaya Diagnostics',
        date: '2026-06-25',
        notes: 'No fracture, mild wear'
      });

      console.log('Seed: Reports created.');

      await Payment.create({
        patientId: patient._id,
        type: 'appointment',
        desc: `Consultation — ${docGeneral.name}`,
        amount: docGeneral.fee,
        method: 'UPI',
        status: 'success',
        txn: 'TXN2026072000123',
        date: '2026-07-20'
      });

      await Payment.create({
        patientId: patient._id,
        type: 'appointment',
        desc: `Consultation — ${docDerma.name}`,
        amount: docDerma.fee,
        method: 'UPI',
        status: 'success',
        txn: 'TXN2026071000789',
        date: '2026-07-10'
      });

      await Payment.create({
        patientId: patient._id,
        type: 'appointment',
        desc: `Consultation — ${docOrtho.name}`,
        amount: docOrtho.fee,
        method: 'Wallet',
        status: 'success',
        txn: 'TXN2026062800321',
        date: '2026-06-28'
      });

      console.log('Seed: Payments created.');
    }

    const medCount = await Medicine.countDocuments();
    if (medCount === 0) {
      const mockMedicines = [
        { name: 'Aspirin 75mg', mfg: 'Bayer', price: 45, pack: 'Strip of 15 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Cetirizine 10mg', mfg: 'Cipla', price: 32, pack: 'Strip of 10 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Paracetamol 500mg', mfg: 'GSK', price: 18, pack: 'Strip of 15 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Amoxicillin 500mg', mfg: 'Ranbaxy', price: 85, pack: 'Strip of 10 capsules', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Omeprazole 20mg', mfg: 'Sun Pharma', price: 62, pack: 'Strip of 10 capsules', rx: false, stock: true, icon: '💊', image: 'images/pill_bottle.png' },
        { name: 'Calamine Lotion 100ml', mfg: 'Lacto Calamine', price: 120, pack: '1 Bottle', rx: false, stock: true, icon: '🧴', image: 'images/lotion_bottle.png' },
        { name: 'Ibuprofen 400mg', mfg: 'Abbott', price: 28, pack: 'Strip of 10 tablets', rx: false, stock: false, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Glucosamine 1500mg', mfg: 'Inlife', price: 450, pack: 'Bottle of 60 tablets', rx: false, stock: true, icon: '💊', image: 'images/pill_bottle.png' },
        { name: 'Pantocid 40mg', mfg: 'Alkem', price: 110, pack: 'Strip of 15 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Limcee 500mg', mfg: 'Abbott', price: 25, pack: 'Strip of 15 tablets', rx: false, stock: true, icon: '💊', image: 'images/limcee_vit_c.png' },
        { name: 'Combiflam', mfg: 'Sanofi', price: 42, pack: 'Strip of 20 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Montair LC', mfg: 'Cipla', price: 180, pack: 'Strip of 10 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Metformin 500mg', mfg: 'USV Health', price: 35, pack: 'Strip of 10 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Azithral 500mg', mfg: 'Alembic', price: 120, pack: 'Strip of 5 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Volini Gel 50g', mfg: 'Sun Pharma', price: 165, pack: '1 Tube', rx: false, stock: true, icon: '🧴', image: 'images/volini_gel.png' },
        { name: 'Becosules Capsules', mfg: 'Pfizer', price: 50, pack: 'Strip of 20 capsules', rx: false, stock: true, icon: '💊', image: 'images/pill_bottle.png' },
        { name: 'Crocin Pain Relief', mfg: 'GSK', price: 40, pack: 'Strip of 10 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Digene Gel 200ml', mfg: 'Abbott', price: 150, pack: '1 Bottle', rx: false, stock: true, icon: '🧴', image: 'images/digene_syrup.png' },
        { name: 'Vicks Vaporub 50g', mfg: 'P&G', price: 155, pack: '1 Jar', rx: false, stock: true, icon: '🧴', image: 'images/blue_jar.png' },
        { name: 'Econorm Sachet', mfg: 'Dr. Reddys', price: 55, pack: '1 Sachet', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Dolo 650', mfg: 'Micro Labs', price: 30, pack: 'Strip of 15 tablets', rx: false, stock: true, icon: '💊', image: 'images/dolo_650.png' },
        { name: 'Allegra 120mg', mfg: 'Sanofi', price: 210, pack: 'Strip of 10 tablets', rx: true, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Zantac 150mg', mfg: 'GSK', price: 45, pack: 'Strip of 30 tablets', rx: false, stock: true, icon: '💊', image: 'images/tablet_strip.png' },
        { name: 'Neosporin Ointment 20g', mfg: 'GSK', price: 110, pack: '1 Tube', rx: false, stock: true, icon: '🧴', image: 'images/ointment_tube.png' }
      ];

      for (const med of mockMedicines) {
        const newMed = new Medicine(med);
        await newMed.save();
      }
      console.log('Seed: Medicines catalog created successfully.');
    }

    const reviewCount = await Review.countDocuments();
    if (reviewCount === 0) {
      const docGeneral = await User.findOne({ email: 'sneha@deardoctor.com' });
      const docCardio = await User.findOne({ email: 'priya@deardoctor.com' });

      if (docGeneral && docCardio) {
        await Review.create([
          {
            docId: docGeneral._id,
            patientName: 'Amit Verma',
            rating: 5,
            comment: 'Very polite doctor, explained the diagnosis clearly. Highly recommended!',
            date: '2026-07-16'
          },
          {
            docId: docGeneral._id,
            patientName: 'Ritu Singh',
            rating: 4.8,
            comment: 'CityMed Clinic is very clean and the doctor is very professional.',
            date: '2026-07-15'
          },
          {
            docId: docCardio._id,
            patientName: 'Sunil Kumar',
            rating: 5,
            comment: 'Excellent cardiac treatment. Saved my father\'s life!',
            date: '2026-07-14'
          }
        ]);
        console.log('Seed: Reviews created.');
      }
    }

    const notifCount = await Notification.countDocuments();
    if (notifCount === 0 && patient) {
      await Notification.create([
        {
          patientId: patient._id,
          title: 'Prescription Uploaded',
          msg: 'Dr. Priya Patel uploaded a new prescription for your consultation.',
          time: '2 hours ago',
          read: false,
          type: 'prescription'
        },
        {
          patientId: patient._id,
          title: 'Appointment Confirmed',
          msg: 'Your visit with Dr. Sneha Reddy on 2026-07-20 at 10:30 AM is confirmed.',
          time: '1 day ago',
          read: true,
          type: 'appointment'
        },
        {
          patientId: patient._id,
          title: 'Lab Report Ready',
          msg: 'Your Complete Blood Count (CBC) test report is ready to download.',
          time: '3 days ago',
          read: true,
          type: 'report'
        }
      ]);
      console.log('Seed: Notifications created.');
    }

    const orderCount = await Order.countDocuments();
    if (orderCount === 0 && patient) {
      await Order.create([
        {
          patientId: patient._id,
          items: [
            'Paracetamol 500mg (Strip of 15 tablets)',
            'Cetirizine 10mg (Strip of 10 tablets)'
          ],
          total: 50,
          status: 'dispatched',
          date: '2026-07-18'
        },
        {
          patientId: patient._id,
          items: [
            'Calamine Lotion 100ml (1 Bottle)'
          ],
          total: 120,
          status: 'delivered',
          date: '2026-07-15'
        }
      ]);
      console.log('Seed: Orders created.');
    }
  } catch (error) {
    console.error('Seed error:', error.message);
  }
};

module.exports = seedData;
