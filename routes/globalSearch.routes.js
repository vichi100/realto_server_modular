// routes/globalSearch.routes.js

const router = require("express").Router();
const Controller = require("../controllers/globalSearch.controller");
const auth = require("../middleware/auth.middleware");

// /api/global/search?keyword=...&lat=...&lng=...&radius=...
router.get("/search", auth, Controller.search);

module.exports = router;
