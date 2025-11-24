// services/upload.service.js

const cloudinary = require("cloudinary").v2;
const path = require("path");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});

class UploadService {

  async uploadToCloudinary(filePath) {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        filePath,
        { folder: "realto_uploads" },
        (err, res) => {
          if (err) reject(err);
          else resolve(res.secure_url);
        }
      );
    });
  }

  async uploadLocal(file) {
    return {
      filename: file.filename,
      path: "/uploads/" + file.filename
    };
  }
}

module.exports = new UploadService();
