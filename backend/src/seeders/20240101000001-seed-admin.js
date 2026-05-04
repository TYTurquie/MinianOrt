'use strict';
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('admins', [
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        email: 'admin@minianort.com',
        password: await bcrypt.hash('Admin@123456', 10),
        fullName: 'Admin Minian Ort',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('admins', { email: 'admin@minianort.com' });
  }
};
