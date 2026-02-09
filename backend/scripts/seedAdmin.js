const { sequelize, User } = require('../src/models');
const bcrypt = require('bcrypt');
require('dotenv').config();

const seedAdmin = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');

        // Ensure tables exist
        // await sequelize.sync(); 

        const adminExists = await User.findOne({ where: { email: 'admin@ngo.org' } });
        if (adminExists) {
            console.log('Admin already exists.');
            return;
        }

        const admin = await User.create({
            username: 'AdminUser',
            email: 'admin@ngo.org',
            password: 'password123', // hooks will hash it
            role: 'Admin',
            isActive: true
        });

        console.log('Admin user created:', admin.email);
    } catch (error) {
        console.error('Error seeding admin:', error);
    } finally {
        await sequelize.close();
    }
};

seedAdmin();
