'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('hebcal_configs', [
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        year: 2026,
        geonameid: '3435910',
        showMajor: true,
        showMinor: true,
        showModern: false,
        showZmanim: true,
        daysInAdvance: 10,
        cachedData: null,
        lastUpdated: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('hebcal_configs', {});
  }
};
