const multer = require('multer');

const {
  CloudinaryStorage,
} = require('multer-storage-cloudinary');

const cloudinary =
  require('../config/cloudinary');

const storage =
  new CloudinaryStorage({

    cloudinary,

    params: async () => ({

      folder: 'edtech/videos',

      resource_type: 'video',

      allowed_formats: [
        'mp4',
        'mov',
        'avi',
        'mkv',
      ],

    }),

  });

const videoUpload =
  multer({

    storage,

    limits: {
      fileSize: 100 * 1024 * 1024,
    },

    fileFilter: (req, file, cb) => {

      const allowedMimeTypes = [
        'video/mp4',
        'video/quicktime',
        'video/x-msvideo',
        'video/x-matroska',
      ];

      if (
        allowedMimeTypes.includes(
          file.mimetype
        )
      ) {
        cb(null, true);
      } else {

        cb(
          new Error(
            'Only MP4, MOV, AVI, MKV videos are allowed'
          )
        );

      }

    },

  });

module.exports =
  videoUpload;