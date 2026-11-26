const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  role: { type: String, enum: ['patient', 'doctor', 'admin'], default: 'patient' },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  dob: { type: Date },
  bloodGroup: { type: String },
  address: { type: String },
  city: { type: String },
  state: { type: String },
  
  specialty: { type: String },
  qualification: { type: String },
  experience: { type: Number },
  fee: { type: Number },
  clinic: { type: String },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 0 },
  patients: { type: Number, default: 0 },
  online: { type: Boolean, default: false },
  verified: { type: Boolean, default: false },
  bio: { type: String },
  languages: [{ type: String }]
}, { timestamps: true });

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
