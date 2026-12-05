
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables BEFORE importing Sequelize models.
dotenv.config({
    path: path.resolve(process.cwd(), '.env'),
});

const db = require('../models');

async function syncDatabase() {
    try {
        const { sequelize } = db;

        // Make sure the database uses a persistent SQLite file.
        console.log('Database configuration:', {
            dialect: sequelize.getDialect(),
            storage: sequelize.options.storage,
        });

        if (!sequelize.options.storage) {
            throw new Error(
                'SQLite storage path is missing. Check config.ts.',
            );
        }

        // Check that Customer was successfully registered.
        if (!sequelize.models.Customer) {
            throw new Error(
                'Customer model was not loaded by Sequelize.',
            );
        }

        console.log(
            'Loaded models:',
            Object.keys(sequelize.models),
        );

        await sequelize.authenticate();

        // Create missing tables and update existing schemas.
        // Do not use force: true.
        await sequelize.sync({ alter: true });

        const tables = await sequelize
            .getQueryInterface()
            .showAllTables();

        console.log('Existing tables:', tables);
        console.log('Customer table exists:', tables.includes('Customer'));

        console.log('Database schema synchronized successfully.');
    } catch (error) {
        console.error('Database synchronization failed:', error);
        process.exitCode = 1;
    } finally {
        await db.sequelize.close();
    }
}

syncDatabase();
