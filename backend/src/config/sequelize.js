require('dotenv').config();

const Sequelize = require('sequelize');
const dbConfig = require('./database');

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const sequelizeOptions = {
  host: config.host,
  port: config.port,
  dialect: config.dialect,
  logging: config.logging
};

if (config.dialectOptions && Object.keys(config.dialectOptions).length > 0) {
  sequelizeOptions.dialectOptions = config.dialectOptions;
}

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  sequelizeOptions
);

const createDatabaseIfNotExists = async () => {
  if (config.dialect === 'postgres') {
    const adminSequelize = new Sequelize(
      'postgres',
      config.username,
      config.password,
      {
        host: config.host,
        port: config.port,
        dialect: 'postgres',
        logging: false
      }
    );

    try {
      await adminSequelize.query(`CREATE DATABASE "${config.database}"`);
    } catch (error) {
      if (!/already exists/i.test(error.message)) {
        throw error;
      }
    } finally {
      await adminSequelize.close();
    }
  }

  if (config.dialect === 'mssql') {
    const adminSequelize = new Sequelize(
      'master',
      config.username,
      config.password,
      {
        host: config.host,
        port: config.port,
        dialect: 'mssql',
        logging: false,
        dialectOptions: config.dialectOptions
      }
    );

    try {
      await adminSequelize.query(`IF DB_ID(N'${config.database}') IS NULL CREATE DATABASE [${config.database}]`);
    } finally {
      await adminSequelize.close();
    }
  }
};

module.exports = {
  sequelize,
  createDatabaseIfNotExists
};
