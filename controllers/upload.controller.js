// controllers/upload.controller.js

const UploadService = require("../services/upload.service");

class UploadController {

  async uploadSingle(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
      }

      const local = await UploadService.uploadLocal(req.file);

      res.json({
        success: true,
        file: local
      });
    } catch (err) {
      next(err);
    }
  }

  async uploadCloud(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
      }

      const uploadedUrl = await UploadService.uploadToCloudinary(req.file.path);

      res.json({
        success: true,
        url: uploadedUrl
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new UploadController();
