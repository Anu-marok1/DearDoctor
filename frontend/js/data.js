const ME = {
  id:'u1',name:'Vaibhav Sharma',email:'vaibhav@example.com',phone:'+91 98765 43210',
  role:'patient',gender:'male',dob:'1998-05-15',blood:'B+',avatar:null,initials:'VS',
  city:'Hyderabad',state:'Telangana',address:'Flat 4B, Green Park, Miyapur',
  joined:'2025-03-15',totalApts:24,activePrescriptions:3,upcomingApts:2
};

const SPECIALTIES = [
  {id:'cardio',name:'Cardiology',icon:'❤️',color:'#e11d48'},
  {id:'neuro',name:'Neurology',icon:'🧠',color:'#7c3aed'},
  {id:'ortho',name:'Orthopedics',icon:'🦴',color:'#2563eb'},
  {id:'derma',name:'Dermatology',icon:'🧴',color:'#ec4899'},
  {id:'pedia',name:'Pediatrics',icon:'👶',color:'#f59e0b'},
  {id:'general',name:'General Physician',icon:'🩺',color:'#0d9488'},
  {id:'ent',name:'ENT',icon:'👂',color:'#06b6d4'},
  {id:'eye',name:'Ophthalmology',icon:'👁️',color:'#8b5cf6'},
  {id:'dental',name:'Dentistry',icon:'🦷',color:'#10b981'},
  {id:'gastro',name:'Gastroenterology',icon:'🫁',color:'#ea580c'},
];

const DOCTORS = [
  {id:'d1',name:'Dr. Priya Patel',initials:'PP',color:'#e11d48',specialty:'cardio',qualification:'MBBS, MD (Cardiology)',experience:12,fee:800,clinic:'HeartCare Clinic',city:'Mumbai',rating:4.8,reviews:234,patients:1890,online:true,verified:true,languages:['English','Hindi','Gujarati'],bio:'Leading cardiologist with 12 years of experience in interventional cardiology and heart failure management.'},
  {id:'d2',name:'Dr. Arjun Mehta',initials:'AM',color:'#2563eb',specialty:'ortho',qualification:'MBBS, MS (Orthopedics)',experience:15,fee:1000,clinic:'BoneWell Center',city:'Delhi',rating:4.7,reviews:189,patients:2100,online:true,verified:true,languages:['English','Hindi'],bio:'Expert in joint replacement surgery and sports medicine with international training.'},
  {id:'d3',name:'Dr. Sneha Reddy',initials:'SR',color:'#0d9488',specialty:'general',qualification:'MBBS, DNB (Family Medicine)',experience:8,fee:500,clinic:'CityMed Clinic',city:'Hyderabad',rating:4.9,reviews:312,patients:3400,online:true,verified:true,languages:['English','Hindi','Telugu'],bio:'Trusted family physician known for her patient-centric approach and preventive healthcare.'},
  {id:'d4',name:'Dr. Karan Joshi',initials:'KJ',color:'#7c3aed',specialty:'neuro',qualification:'MBBS, DM (Neurology)',experience:10,fee:1200,clinic:'NeuroCare Hospital',city:'Bangalore',rating:4.6,reviews:156,patients:1200,online:false,verified:true,languages:['English','Hindi','Kannada'],bio:'Specialist in epilepsy, stroke, and neurodegenerative disorders.'},
  {id:'d5',name:'Dr. Meera Nair',initials:'MN',color:'#ec4899',specialty:'derma',qualification:'MBBS, MD (Dermatology)',experience:7,fee:700,clinic:'SkinGlow Dermatology',city:'Chennai',rating:4.8,reviews:278,patients:2800,online:true,verified:true,languages:['English','Tamil','Malayalam'],bio:'Expert in cosmetic dermatology, acne treatment, and laser procedures.'},
  {id:'d6',name:'Dr. Rahul Kumar',initials:'RK',color:'#f59e0b',specialty:'pedia',qualification:'MBBS, MD (Pediatrics)',experience:9,fee:600,clinic:'KidsCare Clinic',city:'Pune',rating:4.9,reviews:345,patients:4200,online:true,verified:true,languages:['English','Hindi','Marathi'],bio:'Passionate about child health and developmental pediatrics.'},
  {id:'d7',name:'Dr. Ananya Singh',initials:'AS',color:'#06b6d4',specialty:'ent',qualification:'MBBS, MS (ENT)',experience:6,fee:650,clinic:'ENT Specialist Center',city:'Hyderabad',rating:4.5,reviews:98,patients:980,online:true,verified:true,languages:['English','Hindi','Telugu'],bio:'Experienced in sinus surgery, hearing disorders, and throat conditions.'},
  {id:'d8',name:'Dr. Vikram Desai',initials:'VD',color:'#8b5cf6',specialty:'eye',qualification:'MBBS, MS (Ophthalmology)',experience:14,fee:900,clinic:'ClearVision Eye Hospital',city:'Mumbai',rating:4.7,reviews:210,patients:3100,online:false,verified:true,languages:['English','Hindi','Gujarati'],bio:'Renowned for LASIK surgery and cataract management.'},
  {id:'d9',name:'Dr. Kavitha Rao',initials:'KR',color:'#10b981',specialty:'dental',qualification:'BDS, MDS (Orthodontics)',experience:11,fee:550,clinic:'SmilePerfect Dental',city:'Bangalore',rating:4.8,reviews:167,patients:1900,online:false,verified:true,languages:['English','Kannada','Telugu'],bio:'Orthodontics specialist with expertise in Invisalign and braces.'},
  {id:'d10',name:'Dr. Sameer Shah',initials:'SS',color:'#ea580c',specialty:'gastro',qualification:'MBBS, DM (Gastro)',experience:13,fee:1100,clinic:'DigestCare Hospital',city:'Ahmedabad',rating:4.6,reviews:134,patients:1600,online:true,verified:true,languages:['English','Hindi','Gujarati'],bio:'Expert in endoscopy, liver diseases, and inflammatory bowel conditions.'},
  {id:'d11',name:'Dr. Vikram Malhotra',initials:'VM',color:'#e11d48',specialty:'cardio',qualification:'MBBS, MD, DM (Cardiology)',experience:16,fee:900,clinic:'Malhotra Cardiology Centre',city:'Bangalore',rating:4.9,reviews:142,patients:2400,online:true,verified:true,languages:['English','Hindi','Kannada'],bio:'Distinguished cardiologist specializing in non-invasive imaging and preventive vascular care.'},
  {id:'d12',name:'Dr. Anjali Deshmukh',initials:'AD',color:'#f59e0b',specialty:'pedia',qualification:'MBBS, DCH, MD (Pediatrics)',experience:14,fee:750,clinic:'Lotus Children Clinic',city:'Hyderabad',rating:4.8,reviews:205,patients:3100,online:true,verified:true,languages:['English','Telugu','Marathi'],bio:'Senior pediatrician specializing in neonatal intensive care and child nutrition guidance.'},
  {id:'d13',name:'Dr. Amit Banerjee',initials:'AB',color:'#0d9488',specialty:'general',qualification:'MBBS, MD (Medicine)',experience:18,fee:400,clinic:'People Care Clinic',city:'Kolkata',rating:4.7,reviews:190,patients:5400,online:true,verified:true,languages:['English','Bengali','Hindi'],bio:'Respected general physician dedicated to primary care and lifestyle disease counselling.'},
  {id:'d14',name:'Dr. Sunita Krishnan',initials:'SK',color:'#ea580c',specialty:'gastro',qualification:'MBBS, DM (Gastroenterology)',experience:10,fee:950,clinic:'GastroHealth Diagnostic',city:'Chennai',rating:4.8,reviews:118,patients:1400,online:true,verified:true,languages:['English','Tamil','Malayalam'],bio:'Focused gastroenterologist with extensive training in hepatology and therapeutic endoscopy.'},
  {id:'d15',name:'Dr. Sandeep Dixit',initials:'SD',color:'#2563eb',specialty:'ortho',qualification:'MBBS, MS (Orthopedics)',experience:13,fee:850,clinic:'Dixit Ortho Clinic',city:'Delhi',rating:4.7,reviews:154,patients:2200,online:true,verified:true,languages:['English','Hindi','Punjabi'],bio:'Experienced orthopedic surgeon specializing in knee and hip arthroplasty.'},
  {id:'d16',name:'Dr. Rajesh Khanna',initials:'RK',color:'#ec4899',specialty:'derma',qualification:'MBBS, MD (Dermatology)',experience:11,fee:750,clinic:'ClearSkin Dermatology',city:'Mumbai',rating:4.8,reviews:198,patients:2900,online:true,verified:true,languages:['English','Hindi','Marathi'],bio:'Dermatologist focused on chronic skin condition management and advanced laser skin rejuvenation.'},
  {id:'d17',name:'Dr. Kavitha Rao',initials:'KR',color:'#8b5cf6',specialty:'eye',qualification:'MBBS, MS (Ophthalmology)',experience:12,fee:600,clinic:'Netra Eye Care',city:'Chennai',rating:4.6,reviews:142,patients:2100,online:true,verified:true,languages:['English','Tamil','Telugu'],bio:'Expert in diagnosing corneal disorders, glaucoma management, and computerized vision test guidance.'},
  {id:'d18',name:'Dr. Harish Salve',initials:'HS',color:'#06b6d4',specialty:'ent',qualification:'MBBS, MS (ENT)',experience:15,fee:700,clinic:'Hyderabad ENT & Sinus Center',city:'Hyderabad',rating:4.9,reviews:215,patients:3600,online:true,verified:true,languages:['English','Hindi','Telugu'],bio:'Distinguished otorhinolaryngologist specializing in micro-ear surgery and sinus headache solutions.'},
  {id:'d19',name:'Dr. Meenakshi Iyer',initials:'MI',color:'#7c3aed',specialty:'neuro',qualification:'MBBS, DM (Neurology)',experience:9,fee:1100,clinic:'NeuroLife Hospital',city:'Pune',rating:4.8,reviews:110,patients:1150,online:true,verified:true,languages:['English','Marathi','Tamil'],bio:'Skilled neurologist specializing in headache disorders, neuromuscular conditions, and sleep clinic logs.'},
  {id:'d20',name:'Dr. Suresh Pillai',initials:'SP',color:'#10b981',specialty:'dental',qualification:'BDS, MDS (Dentistry)',experience:8,fee:500,clinic:'Pillai Family Dental Care',city:'Bangalore',rating:4.7,reviews:98,patients:1100,online:true,verified:true,languages:['English','Kannada','Malayalam'],bio:'Gentle dentist specializing in root canal therapy, crowns, bridges, and child dental health.'},
];

const APPOINTMENTS = [
  {id:'a1',doctorId:'d3',date:'2026-07-20',time:'10:30',type:'in-person',status:'confirmed',symptoms:'Fever and body ache for 3 days',clinic:'CityMed Clinic, Miyapur'},
  {id:'a2',doctorId:'d1',date:'2026-07-22',time:'14:00',type:'video',status:'booked',symptoms:'Routine heart checkup',clinic:'Online Consultation'},
  {id:'a3',doctorId:'d5',date:'2026-07-10',time:'11:00',type:'in-person',status:'completed',symptoms:'Skin rash on arms',clinic:'SkinGlow Dermatology, Chennai'},
  {id:'a4',doctorId:'d6',date:'2026-07-05',time:'09:30',type:'video',status:'completed',symptoms:'Child vaccination schedule',clinic:'Online Consultation'},
  {id:'a5',doctorId:'d2',date:'2026-06-28',time:'16:00',type:'in-person',status:'completed',symptoms:'Knee pain while walking',clinic:'BoneWell Center, Delhi'},
  {id:'a6',doctorId:'d3',date:'2026-06-15',time:'10:00',type:'in-person',status:'cancelled',symptoms:'Headache',clinic:'CityMed Clinic, Miyapur'},
];

const PRESCRIPTIONS = [
  {id:'rx1',aptId:'a3',doctorId:'d5',doctorName:'Dr. Meera Nair',specialty:'Dermatology',diagnosis:'Contact Dermatitis — mild allergic reaction',medicines:[{name:'Cetirizine 10mg',dosage:'1 tablet',freq:'Once daily',duration:'7 days',instructions:'After dinner'},{name:'Calamine Lotion',dosage:'Apply thin layer',freq:'Twice daily',duration:'14 days',instructions:'On affected areas'},{name:'Mometasone Cream 0.1%',dosage:'Apply sparingly',freq:'Once daily',duration:'7 days',instructions:'At night, avoid eyes'}],instructions:'Avoid hot water baths. Wear cotton clothes. Follow up if no improvement in 7 days.',followUp:'2026-07-24',date:'2026-07-10'},
  {id:'rx2',aptId:'a4',doctorId:'d6',doctorName:'Dr. Rahul Kumar',specialty:'Pediatrics',diagnosis:'Routine vaccination — DPT Booster',medicines:[{name:'Paracetamol Syrup',dosage:'5ml',freq:'If fever >100°F',duration:'2 days',instructions:'Every 6 hours as needed'}],instructions:'Slight fever is normal after vaccination. Apply ice pack on injection site.',followUp:'2026-08-05',date:'2026-07-05'},
  {id:'rx3',aptId:'a5',doctorId:'d2',doctorName:'Dr. Arjun Mehta',specialty:'Orthopedics',diagnosis:'Patellofemoral Pain Syndrome — mild',medicines:[{name:'Ibuprofen 400mg',dosage:'1 tablet',freq:'Twice daily',duration:'10 days',instructions:'After meals'},{name:'Glucosamine 1500mg',dosage:'1 tablet',freq:'Once daily',duration:'30 days',instructions:'With breakfast'}],instructions:'Do knee strengthening exercises. Avoid squats and stairs. Use knee support while walking.',followUp:'2026-07-28',date:'2026-06-28'},
];

const REPORTS = [
  {id:'rp1',type:'blood_test',name:'Complete Blood Count (CBC)',lab:'SRL Diagnostics',date:'2026-07-08',notes:'All values normal'},
  {id:'rp2',type:'ecg',name:'ECG Report',lab:'Apollo Diagnostics',date:'2026-06-20',notes:'Normal sinus rhythm'},
  {id:'rp3',type:'xray',name:'Knee X-Ray (Both)',lab:'Vijaya Diagnostics',date:'2026-06-25',notes:'No fracture, mild wear'},
  {id:'rp4',type:'blood_test',name:'Lipid Profile',lab:'SRL Diagnostics',date:'2026-05-15',notes:'Slightly elevated LDL'},
];

const MEDICINES = [
  {id:'m1',name:'Aspirin 75mg',mfg:'Bayer',price:45,pack:'Strip of 15 tablets',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m2',name:'Cetirizine 10mg',mfg:'Cipla',price:32,pack:'Strip of 10 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m3',name:'Paracetamol 500mg',mfg:'GSK',price:18,pack:'Strip of 15 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m4',name:'Amoxicillin 500mg',mfg:'Ranbaxy',price:85,pack:'Strip of 10 capsules',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m5',name:'Omeprazole 20mg',mfg:'Sun Pharma',price:62,pack:'Strip of 10 capsules',rx:false,stock:true,icon:'💊',image:'images/pill_bottle.png'},
  {id:'m6',name:'Calamine Lotion 100ml',mfg:'Lacto Calamine',price:120,pack:'1 Bottle',rx:false,stock:true,icon:'🧴',image:'images/lotion_bottle.png'},
  {id:'m7',name:'Ibuprofen 400mg',mfg:'Abbott',price:28,pack:'Strip of 10 tablets',rx:false,stock:false,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m8',name:'Glucosamine 1500mg',mfg:'Inlife',price:450,pack:'Bottle of 60 tablets',rx:false,stock:true,icon:'💊',image:'images/pill_bottle.png'},
  {id:'m9',name:'Pantocid 40mg',mfg:'Alkem',price:110,pack:'Strip of 15 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m10',name:'Limcee 500mg',mfg:'Abbott',price:25,pack:'Strip of 15 tablets',rx:false,stock:true,icon:'💊',image:'images/limcee_vit_c.png'},
  {id:'m11',name:'Combiflam',mfg:'Sanofi',price:42,pack:'Strip of 20 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m12',name:'Montair LC',mfg:'Cipla',price:180,pack:'Strip of 10 tablets',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m13',name:'Metformin 500mg',mfg:'USV Health',price:35,pack:'Strip of 10 tablets',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m14',name:'Azithral 500mg',mfg:'Alembic',price:120,pack:'Strip of 5 tablets',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m15',name:'Volini Gel 50g',mfg:'Sun Pharma',price:165,pack:'1 Tube',rx:false,stock:true,icon:'🧴',image:'images/volini_gel.png'},
  {id:'m16',name:'Becosules Capsules',mfg:'Pfizer',price:50,pack:'Strip of 20 capsules',rx:false,stock:true,icon:'💊',image:'images/pill_bottle.png'},
  {id:'m17',name:'Crocin Pain Relief',mfg:'GSK',price:40,pack:'Strip of 10 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m18',name:'Digene Gel 200ml',mfg:'Abbott',price:150,pack:'1 Bottle',rx:false,stock:true,icon:'🧴',image:'images/digene_syrup.png'},
  {id:'m19',name:'Vicks Vaporub 50g',mfg:'P&G',price:155,pack:'1 Jar',rx:false,stock:true,icon:'🧴',image:'images/blue_jar.png'},
  {id:'m20',name:'Econorm Sachet',mfg:'Dr. Reddys',price:55,pack:'1 Sachet',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m21',name:'Dolo 650',mfg:'Micro Labs',price:30,pack:'Strip of 15 tablets',rx:false,stock:true,icon:'💊',image:'images/dolo_650.png'},
  {id:'m22',name:'Allegra 120mg',mfg:'Sanofi',price:210,pack:'Strip of 10 tablets',rx:true,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m23',name:'Zantac 150mg',mfg:'GSK',price:45,pack:'Strip of 30 tablets',rx:false,stock:true,icon:'💊',image:'images/tablet_strip.png'},
  {id:'m24',name:'Neosporin Ointment 20g',mfg:'GSK',price:110,pack:'1 Tube',rx:false,stock:true,icon:'🧴',image:'images/ointment_tube.png'},
];

const ORDERS = [
  {id:'o1',rxId:'rx1',items:['Cetirizine 10mg x2','Calamine Lotion x1','Mometasone Cream x1'],total:340,status:'delivered',date:'2026-07-11',delivery:'2026-07-13'},
  {id:'o2',rxId:'rx3',items:['Ibuprofen 400mg x1','Glucosamine 1500mg x1'],total:478,status:'shipped',date:'2026-06-29',delivery:'2026-07-01'},
];

const PAYMENTS = [
  {id:'p1',type:'appointment',desc:'Consultation — Dr. Sneha Reddy',amount:500,method:'UPI',status:'success',txn:'TXN2026072000123',date:'2026-07-20'},
  {id:'p2',type:'appointment',desc:'Consultation — Dr. Priya Patel',amount:800,method:'Card',status:'pending',txn:null,date:'2026-07-22'},
  {id:'p3',type:'pharmacy',desc:'Medicine Order #o1',amount:340,method:'UPI',status:'success',txn:'TXN2026071100456',date:'2026-07-11'},
  {id:'p4',type:'appointment',desc:'Consultation — Dr. Meera Nair',amount:700,method:'UPI',status:'success',txn:'TXN2026071000789',date:'2026-07-10'},
  {id:'p5',type:'appointment',desc:'Consultation — Dr. Arjun Mehta',amount:1000,method:'Wallet',status:'success',txn:'TXN2026062800321',date:'2026-06-28'},
  {id:'p6',type:'appointment',desc:'Consultation — Dr. Sneha Reddy',amount:500,method:'UPI',status:'refunded',txn:'TXN2026061500654',date:'2026-06-15'},
];

const REVIEWS_DATA = [
  {id:'rv1',docId:'d3',patient:'Vaibhav S.',rating:5,comment:'Dr. Sneha is incredibly thorough and caring. She took time to explain everything clearly. Highly recommended!',anon:false,date:'2026-07-10'},
  {id:'rv2',docId:'d3',patient:'Anita M.',rating:5,comment:'Best family doctor in Hyderabad. Always available and very knowledgeable.',anon:false,date:'2026-07-05'},
  {id:'rv3',docId:'d3',patient:'Anonymous',rating:4,comment:'Good doctor, but waiting time can be long on weekdays.',anon:true,date:'2026-06-28'},
  {id:'rv4',docId:'d1',patient:'Rahul K.',rating:5,comment:'Dr. Priya saved my life. Exceptional cardiologist with a genuine concern for patients.',anon:false,date:'2026-07-08'},
  {id:'rv5',docId:'d1',patient:'Sanjay P.',rating:4,comment:'Very professional. The clinic is well-maintained and staff is helpful.',anon:false,date:'2026-06-20'},
];

const NOTIFICATIONS = [
  {id:'n1',type:'reminder',title:'Appointment Tomorrow',msg:'Your appointment with Dr. Sneha Reddy is tomorrow at 10:30 AM',icon:'📅',read:false,time:'2 hours ago'},
  {id:'n2',type:'prescription',title:'New Prescription',msg:'Dr. Meera Nair has sent you a prescription for your recent visit',icon:'💊',read:false,time:'5 hours ago'},
  {id:'n3',type:'delivery',title:'Order Delivered',msg:'Your medicine order #o1 has been delivered successfully',icon:'📦',read:false,time:'1 day ago'},
  {id:'n4',type:'payment',title:'Payment Successful',msg:'₹500 paid for consultation with Dr. Sneha Reddy via UPI',icon:'✅',read:true,time:'2 days ago'},
  {id:'n5',type:'follow_up',title:'Follow-up Reminder',msg:'Dr. Arjun Mehta recommended a follow-up on Jul 28',icon:'🔔',read:true,time:'3 days ago'},
  {id:'n6',type:'report',title:'Report Ready',msg:'Your CBC test results from SRL Diagnostics are ready to view',icon:'📋',read:true,time:'5 days ago'},
];

const AVAILABLE_SLOTS = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];
const BOOKED_SLOTS = ['10:00','11:30','15:30'];

const MONTHLY_SPEND = [
  {month:'Jan',amount:2400},{month:'Feb',amount:800},{month:'Mar',amount:3200},
  {month:'Apr',amount:1500},{month:'May',amount:4200},{month:'Jun',amount:2800},{month:'Jul',amount:3500}
];

const CATEGORY_SPEND = [
  {cat:'Consultations',amount:8200,pct:42,color:'#0d9488'},
  {cat:'Medicines',amount:4800,pct:24,color:'#f59e0b'},
  {cat:'Lab Tests',amount:3200,pct:16,color:'#2563eb'},
  {cat:'Video Calls',amount:2400,pct:12,color:'#7c3aed'},
  {cat:'Other',amount:1200,pct:6,color:'#6b7280'},
];

const DOC_DASHBOARD = {
  todayApts:8,totalPatients:1890,monthEarnings:64000,avgRating:4.8,
  pendingApts:3,completedMonth:82,cancelRate:'4.2%'
};

const ADMIN_STATS = {
  totalUsers:25400,totalDocs:890,totalApts:145000,monthRevenue:2850000,
  activeToday:4200,verified:812,pending:23
};
