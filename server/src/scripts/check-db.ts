
const db = require('../models');

async function checkDatabase() {
  try {
    const counts = {
      customers: await db.Customer.count(),
      subjects: await db.Subject.count(),
      classTypes: await db.ClassType.count(),
      tuitionMethods: await db.Tuitionm.count(),
    };

    console.table(counts);
  } catch (error) {
    console.error(error);
  } finally {
    await db.sequelize.close();
  }
}

checkDatabase();
