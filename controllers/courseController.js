const Course = require('../models/Course');
const cloudinary = require('../config/cloudinary');

// ================= CREATE COURSE =================
exports.createCourse = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      category,
      level,
      language,
      price,
      benefits,
      prerequisites,
    } = req.body;

    // ================= THUMBNAIL =================
    const thumbnail =
      req.files.thumbnail?.[0]?.path;

    const thumbnailPublicId =
      req.files.thumbnail?.[0]?.filename;

    const videoUrl =
      req.files.video?.[0]?.path;

    const videoPublicId =
      req.files.video?.[0]?.filename;

    // ================= VALIDATION =================
    if (!title || !description || !category || !thumbnail) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // ================= CREATE COURSE =================
    const course = await Course.create({
      instructor: req.user._id,
      title,
      subtitle,
      description,
      category,
      level,
      language,
      price,
      thumbnail,
      thumbnailPublicId,
      benefits: benefits ? JSON.parse(benefits) : [],
      prerequisites: prerequisites ? JSON.parse(prerequisites) : [],
      introVideoUrl: videoUrl,
      introVideoPublicId: videoPublicId,
    });

    // ================= RESPONSE =================
    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET ALL COURSES =================
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      approvalStatus: 'approved',
      isPublished: true,
    })
      .populate('instructor', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalCourses: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET SINGLE COURSE =================
exports.getSingleCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name email')
      .populate('enrolledStudents', 'name email');

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= GET TEACHER COURSES =================
exports.getTeacherCourses = async (req, res) => {
  try {
    const courses = await Course.find({
      instructor: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalCourses: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ================= UPDATE COURSE =================
exports.updateCourse = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      description,
      category,
      level,
      language,
      price,
      benefits,
      prerequisites,
      isPublished,
    } = req.body;

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // ================= CHECK OWNER =================
    if (course.instructor.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access',
      });
    }

    // ================= UPDATE THUMBNAIL =================
    if (req.files?.thumbnail?.[0]) {
      course.thumbnail = req.files.thumbnail[0].path;
      course.thumbnailPublicId = req.files.thumbnail[0].filename;
    }

    // ================= UPDATE VIDEO =================
    if (req.files?.video?.[0]) {
      course.introVideoUrl = req.files.video[0].path;
      course.introVideoPublicId = req.files.video[0].filename;
    }

    // ================= UPDATE FIELDS =================
    course.title = title || course.title;
    course.subtitle = subtitle || course.subtitle;
    course.description = description || course.description;
    course.category = category || course.category;
    course.level = level || course.level;
    course.language = language || course.language;
    course.price = price || course.price;

    course.isPublished = isPublished !== undefined ? isPublished : course.isPublished;

    course.benefits = benefits ? JSON.parse(benefits) : course.benefits;
    course.prerequisites = prerequisites ? JSON.parse(prerequisites) : course.prerequisites;

    await course.save();

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      course,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= TOGGLE PUBLISH COURSE =================
exports.togglePublishCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    // ================= CHECK COURSE =================
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // ================= CHECK OWNER =================
    if (
      course.instructor.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access',
      });
    }

    // ================= TOGGLE PUBLISH STATUS =================
    course.isPublished = !course.isPublished;

    await course.save();

    res.status(200).json({
      success: true,
      message: course.isPublished
        ? 'Course published successfully'
        : 'Course unpublished successfully',
      course,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= DELETE COURSE =================
// ================= DELETE COURSE =================
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    // ================= CHECK COURSE =================
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // ================= CHECK OWNER =================
    if (
      course.instructor.toString() !==
      req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access',
      });
    }

    // ================= DELETE THUMBNAIL =================
    if (course.thumbnailPublicId) {
      await cloudinary.uploader.destroy(
        course.thumbnailPublicId
      );
    }

    // ================= DELETE INTRO VIDEO =================
    if (course.introVideoPublicId) {
      await cloudinary.uploader.destroy(
        course.introVideoPublicId,
        {
          resource_type: 'video',
        }
      );
    }

    // ================= DELETE COURSE FROM DB =================
    await course.deleteOne();

    // ================= RESPONSE =================
    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};