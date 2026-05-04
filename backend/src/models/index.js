const Sequelize = require('sequelize');
const sequelize = require('../config/sequelize');

const Admin = require('./Admin')(sequelize);
const Banner = require('./Banner')(sequelize);
const Video = require('./Video')(sequelize);
const News = require('./News')(sequelize);
const HebcalConfig = require('./HebcalConfig')(sequelize);

const db = {
  sequelize,
  Sequelize,
  Admin,
  Banner,
  Video,
  News,
  HebcalConfig
};

module.exports = db;
