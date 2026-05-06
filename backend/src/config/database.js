require('dotenv').config();

const dialect = process.env.DB_DIALECT || 'postgres';
const commonConfig = {
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'minian_ort_dev',
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || (dialect === 'mssql' ? 1433 : 5432),
  dialect,
  logging: false
};

const dialectOptions = {};

if (dialect === 'mssql') {
  dialectOptions.options = {
    encrypt: process.env.DB_ENCRYPT === 'true',
    enableArithAbort: true
  };

  if (process.env.DB_INSTANCE) {
    dialectOptions.instanceName = process.env.DB_INSTANCE;
  }
}

module.exports = {
  development: {
    ...commonConfig,
    dialectOptions
  },
  production: {
    ...commonConfig,
    dialectOptions
  }
};
