'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('banners', [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        title: 'Bienvenido a Minian de Ort',
        description: 'Únete a nuestra comunidad',
        imageUrl: '/images/banner1.jpg',
        imagePath: 'uploads/banner1.jpg',
        order: 1,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('banners', {});
  }
};
