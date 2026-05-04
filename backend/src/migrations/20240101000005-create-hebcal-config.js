'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('hebcal_configs', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false
      },
      year: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      geonameid: {
        type: Sequelize.STRING,
        defaultValue: '3435910'
      },
      showMajor: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      showMinor: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      showModern: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      showZmanim: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      daysInAdvance: {
        type: Sequelize.INTEGER,
        defaultValue: 10
      },
      cachedData: {
        type: Sequelize.JSON,
        allowNull: true
      },
      lastUpdated: {
        type: Sequelize.DATE,
        allowNull: true
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('hebcal_configs');
  }
};
