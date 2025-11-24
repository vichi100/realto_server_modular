// routes/reminder.routes.js

const router = require("express").Router();
const Controller = require("../controllers/reminder.controller");
const auth = require("../middleware/auth.middleware");

// CREATE
router.post("/", auth, Controller.create);

// GET ALL for logged-in agent
router.get("/", auth, Controller.getAll);

// GET by agent id
router.get("/agent/:agent_id", auth, Controller.getByAgent);

// GET single reminder
router.get("/:reminder_id", auth, Controller.getOne);

// DELETE reminder
router.delete("/:reminder_id", auth, Controller.delete);

module.exports = router;
