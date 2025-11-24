// routes/meeting.routes.js

const router = require("express").Router();
const Controller = require("../controllers/meeting.controller");
const auth = require("../middleware/auth.middleware");

// CREATE MEETING
router.post("/", auth, Controller.create);

// GET ALL FOR LOGGED IN AGENT
router.get("/", auth, Controller.getAll);

// GET MEETINGS BY SPECIFIC AGENT
router.get("/agent/:agent_id", auth, Controller.getByAgent);

// GET SINGLE MEETING
router.get("/:meeting_id", auth, Controller.getOne);

module.exports = router;
