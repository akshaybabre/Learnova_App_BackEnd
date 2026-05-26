const express = require("express");

const router = express.Router();

const {
  createStudent,
  getAllStudents,
  getSingleStudent,
  updateStudent,
  deleteStudent,
} = require(
  "../controllers/studentController"
);

// Create Student
router.post("/create", createStudent);

// Get All Students
router.get("/all",getAllStudents);

// Get Single Student
router.get("/:id", getSingleStudent);

// Update Student
router.put("/update/:id", updateStudent);

// Delete Student
router.delete("/delete/:id", deleteStudent);

module.exports = router;