const multer = require('multer');

const {
  CloudinaryStorage,
} = require('multer-storage-cloudinary');

const cloudinary =
  require('../config/cloudinary');

const storage =
  new CloudinaryStorage({

    cloudinary,

    params: {

      folder:
        'edtech/thumbnails',

      allowed_formats: [
        'jpg',
        'jpeg',
        'png',
        'webp',
        'avif',
      ],

    },

  });

const thumbnailUpload =
  multer({
    storage,
  });

module.exports =
  thumbnailUpload;