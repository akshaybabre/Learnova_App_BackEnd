const express = require("express");

const router = express.Router();

const {
  createTeacher,
  getAllTeachers,
  getSingleTeacher,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/teacherController");

// Create Teacher
router.post("/create", createTeacher);

// Get All Teachers
router.get("/all", getAllTeachers);

// Get Single Teacher
router.get("/:id", getSingleTeacher);

// Update Teacher
router.put("/update/:id", updateTeacher);

// Delete Teacher
router.delete("/delete/:id", deleteTeacher);

module.exports = router;