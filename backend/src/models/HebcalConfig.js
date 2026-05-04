const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const HebcalConfig = sequelize.define('HebcalConfig', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    geonameid: {
      type: DataTypes.STRING,
      defaultValue: '3435910'
    },
    showMajor: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    showMinor: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    showModern: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    showZmanim: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    daysInAdvance: {
      type: DataTypes.INTEGER,
      defaultValue: 10
    },
    cachedData: {
      type: DataTypes.JSON,
      allowNull: true
    },
    lastUpdated: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: 'hebcal_configs',
    timestamps: true
  });

  return HebcalConfig;
};
