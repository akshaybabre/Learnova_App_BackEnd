const express = require('express');
const {
  createCourse,
  getAllCourses,
  getSingleCourse,
  getTeacherCourses,
  updateCourse,
  togglePublishCourse,
  deleteCourse,
} = require('../controllers/courseController');
const {
  protect,
  authorizeRoles,
} = require('../middleware/authMiddleware');
const courseUpload = require('../middleware/courseUpload');

const router = express.Router();

// ================= CREATE COURSE =================
router.post(
  '/create',
  protect,
  authorizeRoles('teacher'),
  courseUpload.fields([
    {
      name: 'thumbnail',
      maxCount: 1,
    },
    {
      name: 'video',
      maxCount: 1,
    },
  ]),
  createCourse
);

// ================= GET ALL COURSES =================
router.get('/all', getAllCourses);


// ================= GET TEACHER COURSES =================
router.get(
  '/teacher/my-courses',
  protect,
  authorizeRoles('teacher'),
  getTeacherCourses
);

// ================= GET SINGLE COURSE =================
router.get('/:id', getSingleCourse);

// ================= UPDATE COURSE =================
router.put(
  '/update/:id',
  protect,
  authorizeRoles('teacher'),
  courseUpload.fields([
    {
      name: 'thumbnail',
      maxCount: 1,
    },
    {
      name: 'video',
      maxCount: 1,
    },
  ]),
  updateCourse
);

// ================= TOGGLE PUBLISH COURSE =================
router.put(
  '/:id/toggle-publish',
  protect,
  authorizeRoles('teacher'),
  togglePublishCourse
);

// ================= DELETE COURSE =================
router.delete(
  '/delete/:id',
  protect,
  authorizeRoles('teacher'),
  deleteCourse
);

module.exports = router;