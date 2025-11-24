// routes/upload.routes.js

const router = require("express").Router();
const multer = require("../utils/multer");
const Controller = require("../controllers/upload.controller");
const auth = require("../middleware/auth.middleware");

// LOCAL UPLOAD
router.post("/local", auth, multer.single("file"), Controller.uploadSingle);

// CLOUDINARY UPLOAD
router.post("/cloud", auth, multer.single("file"), Controller.uploadCloud);

module.exports = router;
