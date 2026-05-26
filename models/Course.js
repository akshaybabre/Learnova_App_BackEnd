const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: '',
    },

    videoUrl: {
      type: String,
      required: true,
    },

    publicId: {
      type: String,
      required: true,
    },

    duration: {
      type: Number,
      default: 0,
    },
    videoSize: {
      type: Number,
      default: 0,
    },
    isPreviewFree: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const sectionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    lectures: [lectureSchema],
  },
  {
    timestamps: true,
  }
);

const courseSchema = new mongoose.Schema(
  {
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    level: {
      type: String,
      enum: [
        'Beginner',
        'Intermediate',
        'Advanced',
      ],
      default: 'Beginner',
    },

    language: {
      type: String,
      default: 'English',
    },

    price: {
      type: Number,
      default: 0,
    },

    thumbnail: {
      type: String,
      required: true,
    },

    thumbnailPublicId: {
      type: String,
      required: true,
    },

    introVideoUrl: {
      type: String,
    },

    introVideoPublicId: {
      type: String,
    },

    benefits: [
      {
        type: String,
      },
    ],

    prerequisites: [
      {
        type: String,
      },
    ],

    sections: [sectionSchema],

    enrolledStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],

    ratings: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },

        rating: {
          type: Number,
          min: 1,
          max: 5,
        },

        review: {
          type: String,
        },
      },
    ],

    averageRating: {
      type: Number,
      default: 0,
    },

    totalReviews: {
      type: Number,
      default: 0,
    },

    totalLectures: {
      type: Number,
      default: 0,
    },

    totalDuration: {
      type: Number,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const Course = mongoose.model(
  'Course',
  courseSchema
);

module.exports = Course;