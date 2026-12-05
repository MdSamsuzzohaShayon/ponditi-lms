
const path = require('path');

const DB_STORAGE = process.env.DB_STORAGE;

const databasePath = (filename: string) =>
  DB_STORAGE
    ? path.resolve(process.cwd(), DB_STORAGE)
    : path.resolve(process.cwd(), 'database', filename);

module.exports = {
  development: {
    dialect: 'sqlite',
    storage: databasePath('ponditi-dev.sqlite'),
    logging: console.log,
  },

  test: {
    dialect: 'sqlite',
    storage: databasePath('ponditi-test.sqlite'),
    logging: false,
  },

  production: {
    dialect: 'sqlite',
    storage: databasePath('ponditi-prod.sqlite'),
    logging: false,
  },
};
