/**
 * Database Seeder
 * 
 * Seeds the database with sample users and activities for testing.
 * Run with: node utils/seeder.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Activity = require('../models/Activity');

// Sample users data
const sampleUsers = [
    { name: 'Admin User', email: 'admin@admin.com', password: 'admin123', role: 'admin', isActive: true },
    { name: 'Rajesh Kumar', email: 'rajesh@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Priya Sharma', email: 'priya@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Amit Patel', email: 'amit@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Sneha Gupta', email: 'sneha@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Vikram Singh', email: 'vikram@indiacorp.com', password: 'password123', role: 'user', isActive: false },
    { name: 'Anjali Desai', email: 'anjali@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Rohan Mehta', email: 'rohan@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Kavita Reddy', email: 'kavita@indiacorp.com', password: 'password123', role: 'user', isActive: true },
    { name: 'Sanjay Verma', email: 'sanjay@indiacorp.com', password: 'password123', role: 'user', isActive: false }
];

// Connect to database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error);
        process.exit(1);
    }
};

// Seed users
const seedUsers = async () => {
    try {
        console.log('🌱 Seeding users...');
        // Generate trend users: 1-5 users PER DAY for the last 45 days
        // This ensures the line graph has data points for every day and fluctuates
        const trendUsers = [];
        for (let day = 0; day < 45; day++) {
            const dailyCount = Math.floor(Math.random() * 5) + 1; // 1 to 5 users per day

            for (let i = 0; i < dailyCount; i++) {
                const date = new Date();
                date.setDate(date.getDate() - day);
                // Varying times within the day
                date.setHours(Math.floor(Math.random() * 24));

                trendUsers.push({
                    name: `User ${day}-${i}`,
                    email: `user${day}-${i}_${Math.random().toString(36).substring(7)}@example.com`,
                    password: 'password123',
                    role: 'user',
                    isActive: Math.random() > 0.1, // 90% active
                    createdAt: date // Pre-assigned date
                });
            }
        }

        const allUsers = [...sampleUsers, ...trendUsers];

        const usersWithHashedPasswords = await Promise.all(
            allUsers.map(async (user) => {
                const salt = await bcrypt.genSalt(10);
                const hashedPassword = await bcrypt.hash(user.password, salt);

                // Use pre-assigned createdAt if available, otherwise default to "old"
                // For sampleUsers, let's set them to 90 days ago so they don't skew the recent chart
                let date = user.createdAt;
                if (!date) {
                    date = new Date();
                    date.setDate(date.getDate() - 90);
                }

                return { ...user, password: hashedPassword, createdAt: date };
            })
        );
        const createdUsers = await User.insertMany(usersWithHashedPasswords);
        console.log(`✅ ${createdUsers.length} users created`);
        return createdUsers;
    } catch (error) {
        console.error('❌ Error seeding users:', error);
        throw error;
    }
};

// Seed activities with Indian context
const seedActivities = async (users) => {
    try {
        console.log('🌱 Seeding activities and sales data...');
        const activities = [];
        const currentDate = new Date();

        // Helper to generate random date in last 90 days
        const getRandomDate = (days = 90) => new Date(currentDate.getTime() - Math.random() * days * 24 * 60 * 60 * 1000);

        for (const user of users) {
            // Signup
            activities.push({
                userId: user._id,
                type: 'signup',
                createdAt: getRandomDate(120)
            });

            // Logins
            const loginCount = Math.floor(Math.random() * 20) + 10;
            for (let i = 0; i < loginCount; i++) {
                activities.push({
                    userId: user._id,
                    type: 'login',
                    createdAt: getRandomDate(30)
                });
            }

            // Sales - Generate SPECIFICALLY for the last 6 months to ensure chart data
            if (user.role === 'user' && user.isActive) {
                // Ensure at least one sale per month for the last 6 months
                for (let m = 0; m < 6; m++) {
                    const date = new Date();
                    date.setMonth(date.getMonth() - m);
                    activities.push({
                        userId: user._id,
                        type: 'sale',
                        amount: Math.floor(Math.random() * 5000) + 2000,
                        description: `Monthly Sale ${m}`,
                        createdAt: date
                    });
                }

                // Add random extra sales
                const extraSales = Math.floor(Math.random() * 10) + 5;
                for (let i = 0; i < extraSales; i++) {
                    activities.push({
                        userId: user._id,
                        type: 'sale',
                        amount: Math.floor(Math.random() * 10000) + 1000,
                        description: `Sale ID: INV-${Math.floor(Math.random() * 10000)}`,
                        createdAt: getRandomDate(180)
                    });
                }
            }
        }
        await Activity.insertMany(activities);
        console.log(`✅ ${activities.length} activity records created`);
    } catch (error) {
        console.error('❌ Error seeding activities:', error);
        throw error;
    }
};

const clearDatabase = async () => {
    try {
        console.log('🗑️  Clearing database...');
        await User.deleteMany({});
        await Activity.deleteMany({});
        console.log('✅ Database cleared');
    } catch (error) {
        throw error;
    }
};

const seedDatabase = async () => {
    try {
        await connectDB();
        await clearDatabase();
        const users = await seedUsers();
        await seedActivities(users);
        console.log('\n📊 Database seeded successfully with Indian Context Data!');
        console.log('\n🔑 Test Credentials:');
        console.log('   Admin: admin@admin.com / admin123');
        console.log('   Staff: rajesh@indiacorp.com / password123');
        process.exit(0);
    } catch (error) {
        console.error('\n❌ Seeding failed:', error);
        process.exit(1);
    }
};

seedDatabase();
