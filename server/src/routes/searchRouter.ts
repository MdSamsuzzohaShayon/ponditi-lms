/**
 * @search teacher and students
 */
const router = require('express').Router();
const { searchTeacher } = require('../controllers/search.controller');
const { ensureStudent } = require('../middleware/auth');

// No need to ensure student, anyone can search for teachers, but only students can hire for teachers.
router.get('/teacher',
    // ensureStudent,
    searchTeacher);

module.exports = router;
