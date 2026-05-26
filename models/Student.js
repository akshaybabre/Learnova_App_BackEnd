const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    phoneNumber: {
      type: String,
      required: true,
    },

    profileImage: {
      public_id: String,
      url: String,
    },

    bio: {
      type: String,
      default: "",
    },

    enrolledCourses: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],

    skills: [
      {
        type: String,
      },
    ],

    interests: [
      {
        type: String,
      },
    ],

    education: {
      type: String,
      default: "",
    },

    learningGoal: {
      type: String,
      default: "",
    },

    totalCoursesEnrolled: {
      type: Number,
      default: 0,
    },

    completedCourses: {
      type: Number,
      default: 0,
    },

    certificatesEarned: {
      type: Number,
      default: 0,
    },

    role: {
      type: String,
      default: "student",
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Student",
  studentSchema
);