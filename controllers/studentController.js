const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

// ================= CREATE STUDENT =================

exports.createStudent = async (req, res) => {
  try {

    const {
      fullName,
      email,
      password,
      phoneNumber,
      bio,
      skills,
      interests,
      education,
      learningGoal,
    } = req.body;

    // Check Existing Student
    const existingStudent =
      await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        success: false,
        message: "Student already exists",
      });
    }

    // Hash Password
    const hashedPassword =
      await bcrypt.hash(password, 10);

    // Create Student
    const student = await Student.create({
      fullName,
      email,
      password: hashedPassword,
      phoneNumber,
      bio,
      skills,
      interests,
      education,
      learningGoal,
    });

    res.status(201).json({
      success: true,
      message:
        "Student created successfully",
      student,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET ALL STUDENTS =================

exports.getAllStudents = async (
  req,
  res
) => {
  try {

    const students =
      await Student.find();

    res.status(200).json({
      success: true,
      students,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= GET SINGLE STUDENT =================

exports.getSingleStudent = async (
  req,
  res
) => {
  try {

    const student =
      await Student.findById(
        req.params.id
      );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      student,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= UPDATE STUDENT =================

exports.updateStudent = async (
  req,
  res
) => {
  try {

    let student =
      await Student.findById(
        req.params.id
      );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    student =
      await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
      );

    res.status(200).json({
      success: true,
      message:
        "Student updated successfully",
      student,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ================= DELETE STUDENT =================

exports.deleteStudent = async (
  req,
  res
) => {
  try {

    const student =
      await Student.findById(
        req.params.id
      );

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await student.deleteOne();

    res.status(200).json({
      success: true,
      message:
        "Student deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};