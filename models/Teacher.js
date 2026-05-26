const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema(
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

    expertise: [
      {
        type: String,
      },
    ],

    experience: {
      type: Number,
      default: 0,
    },

    qualification: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      default: "teacher",
    },

    socialLinks: {
      linkedin: String,
      github: String,
      website: String,
      twitter: String,
    },

    totalCourses: {
      type: Number,
      default: 0,
    },

    totalStudents: {
      type: Number,
      default: 0,
    },

    totalEarnings: {
      type: Number,
      default: 0,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["active", "blocked"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Teacher",
  teacherSchema
);