
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const basename = path.basename(__filename);
const config = require('../config/config');

const db: Record<string, any> = {};

// Select database configuration
const environment = process.env.NODE_ENV || 'development';
const dbConfig = config[environment] || config.development;

// Initialize Sequelize
const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging,
});

console.log('Database configuration:', {
  environment,
  dialect: sequelize.getDialect(),
  storage: dbConfig.storage,
});

// Load model files
const modelFiles = fs.readdirSync(__dirname)
  .filter((file: string) =>
    file !== basename &&
    /\.(js|ts)$/.test(file) &&
    !file.endsWith('.d.ts') &&
    !file.endsWith('.test.js') &&
    !file.endsWith('.test.ts')
  )
  // Prefer compiled JS when available, otherwise load TS.
  .filter((file: string, _: number, files: string[]) => {
    if (!file.endsWith('.ts')) return true;

    const jsFile = file.replace(/\.ts$/, '.js');
    return !files.includes(jsFile);
  });

for (const file of modelFiles) {
  const modelPath = path.join(__dirname, file);
  const model = require(modelPath)(sequelize, Sequelize.DataTypes);

  db[model.name] = model;
}

// Register associations
Object.values(db).forEach((model: any) => {
  if (typeof model.associate === 'function') {
    model.associate(db);
  }
});

// Export Sequelize instance and models
db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
