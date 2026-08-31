import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in the .env file');
    }

    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
    if (existingAdmin) {
      return existingAdmin;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const admin = await User.create({
      name: 'Ayan Admin',
      email: adminEmail.toLowerCase(),
      password: hashedPassword,
      phoneNumber: '+1234567890',
      role: 'admin'
    });

    console.log('Admin seeded successfully:', admin.email);
    return admin;
  } catch (error) {
    console.error('Error seeding admin:', error.message);
    throw error;
  }
};

export default seedAdmin;
