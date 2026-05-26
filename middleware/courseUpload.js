const multer = require('multer');

const {
  CloudinaryStorage,
} = require('multer-storage-cloudinary');

const cloudinary =
  require('../config/cloudinary');

const storage =
  new CloudinaryStorage({

    cloudinary,

    params: async (req, file) => {

      // ================= THUMBNAIL =================
      if (file.fieldname === 'thumbnail') {

        return {
          folder: 'edtech/thumbnails',
          allowed_formats: [
            'jpg',
            'jpeg',
            'png',
            'webp',
            'avif',
          ],
          resource_type: 'image',
        };

      }

      // ================= VIDEO =================
      if (file.fieldname === 'video') {

        return {
          folder: 'edtech/videos',
          resource_type: 'video',
          allowed_formats: [
            'mp4',
            'mov',
            'avi',
            'mkv',
          ],
        };

      }

    },

  });

const courseUpload =
  multer({

    storage,

    limits: {
      fileSize:
        100 * 1024 * 1024,
    },

  });

module.exports =
  courseUpload;