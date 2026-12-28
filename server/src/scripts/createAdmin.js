import dotenv from 'dotenv';
dotenv.config({ path: 'server/.env' });import mongoose from 'mongoose';import bcrypt from 'bcryptjs';import Admin from '../models/Admin.js';
const [email,password]=process.argv.slice(2);if(!email||!password||password.length<12){console.error('Usage: npm run create-admin -- admin@email.com "A-Strong-Password-12+"');process.exit(1)}
await mongoose.connect(process.env.MONGODB_URI);const passwordHash=await bcrypt.hash(password,12);await Admin.findOneAndUpdate({email:email.toLowerCase()},{email:email.toLowerCase(),passwordHash},{upsert:true,new:true});console.log('Admin account created/updated.');await mongoose.disconnect();
