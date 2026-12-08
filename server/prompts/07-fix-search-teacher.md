Here is my search controller:

```
/* eslint-disable operator-linebreak */
/* eslint-disable import/extensions */
/* eslint-disable no-param-reassign */
/**
 * @controller for searching teachers and students
 */

const sequelize = require('sequelize');

const { Op } = sequelize;
const db = require('../models');

const { Customer, Subject, ClassType, Review, Tuitionm } = db;
const { roles, types, scheduledClassStatus } = require('../config/keys.js');

const { TEACHER, STUDENT } = roles;
const { ANY, ONLINE, TL, SL } = types;
const { APPROVED, INCOMPLETE } = scheduledClassStatus;

const searchTeacher = async (req, res) => {
  try {
    const searchQuery = {};
    let where = { isActive: { [Op.or]: [INCOMPLETE, APPROVED] }, role: TEACHER, isAvailable: true, tutionplace: undefined };
    const include = [
      {
        model: Review,
        as: 'Reviewtaker',
      },
    ];

    const searchParams = Object.assign(req.query);

    if (searchParams.location && searchParams.location !== ANY && searchParams.location !== '') {
      where[Op.or] = [{ district: searchParams.location }, { presentaddress: { [Op.substring]: searchParams.location } }];
    }
 
    // Search by location
    if (searchParams.tutionplace && searchParams.tutionplace !== ANY && searchParams.tutionplace !== '' && searchParams.tutionplace !== '0') {
      where.tutionplace = { [Op.like]: `%${searchParams.tutionplace}%` };
    }

    // Search by Tuition Medium
    if (searchParams.TuitionmId && searchParams.TuitionmId !== ANY && searchParams.TuitionmId !== '' && searchParams.TuitionmId !== '0') {
      const newTMArrInt = [];
      if (searchParams.TuitionmId.includes(',')) {
        const newCTIArr = searchParams.TuitionmId.split(',');
        for (let ctiIdx = 0; ctiIdx < newCTIArr.length; ctiIdx += 1) {
          newTMArrInt.push(parseInt(newCTIArr[ctiIdx], 10));
        }
      } else {
        newTMArrInt.push(parseInt(searchParams.TuitionmId, 10));
      }
      include.push({
        model: Tuitionm,
        attributes: [],
        require: true,
      });
      where = { ...where, '$Tuitionms.id$': newTMArrInt };
    }

    if (searchParams.SubjectId && searchParams.SubjectId !== ANY && searchParams.SubjectId !== '' && searchParams.SubjectId !== '0') {
      const newSIArrInt = [];
      if (searchParams.SubjectId.includes(',')) {
        const newCTIArr = searchParams.SubjectId.split(',');
        for (let ctiIdx = 0; ctiIdx < newCTIArr.length; ctiIdx += 1) {
          newSIArrInt.push(parseInt(newCTIArr[ctiIdx], 10));
        }
      } else {
        newSIArrInt.push(parseInt(searchParams.SubjectId, 10));
      }
      include.push({
        model: Subject,
        // @ts-ignore
        attributes: [],
        require: true,
      });
      where = { ...where, '$Subjects.id$': newSIArrInt };
    }

    if (searchParams.ClassTypeId && searchParams.ClassTypeId !== ANY && searchParams.ClassTypeId !== '' && searchParams.ClassTypeId !== '0') {
      const newCTIArrInt = [];
      if (searchParams.ClassTypeId.includes(',')) {
        const newCTIArr = searchParams.ClassTypeId.split(',');
        for (let ctiIdx = 0; ctiIdx < newCTIArr.length; ctiIdx += 1) {
          newCTIArrInt.push(parseInt(newCTIArr[ctiIdx], 10));
        }
      } else {
        newCTIArrInt.push(parseInt(searchParams.ClassTypeId, 10));
      }
      include.push({
        model: ClassType,
        attributes: [],
        require: true,
      });
      where = { ...where, '$ClassTypes.id$': newCTIArrInt };
    }

    searchQuery.where = where;
    // @ts-ignore
    searchQuery.include = include;
    const findTeachers = await Customer.findAll(searchQuery);

    const teachers = findTeachers.map((teacher) => {
      teacher.password = undefined;
      return teacher;
    });


    if (teachers.length > 0) {
      return res.status(200).json({ msg: 'teacher found', teachers });
    }
    return res.status(204).json({ msg: 'No teacher found' });
  } catch (error) {
    console.log(error);
  }
  return res.status(500).json({ msg: 'Internal server error' });
};

module.exports = { searchTeacher };

```

I am using sequalize for database. 

You need to do:
1. Use clear, meaningful, and self-explanatory names for all variables and functions.
2. Apply the KISS (Keep It Simple) and DRY (Don’t Repeat Yourself) principles to ensure the code is clean, readable, and maintainable.
3. Add proper TypeScript typings to improve type safety and reduce potential runtime errors. Try not to use any type
4. Optimize the implementation for better time and space complexity, ensuring improved performance and scalability where possible.
5. Identify and fix any existing errors so the code runs correctly, without altering the original business logic.
6. Break down complex logic into smaller helper functions or subcomponents where it improves readability and structure. Try to make pure functions if possible. Must Apply Single Responsibility Principle (SRP)
7. Implement robust and clean error handling, ensuring edge cases are handled gracefully.

