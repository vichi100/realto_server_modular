// routes/residentialProperty.routes.js

const router = require("express").Router();
const Controller = require("../controllers/residentialProperty.controller");
const auth = require("../middleware/auth.middleware");

// CREATE
router.post("/:type", auth, Controller.create);

// UPDATE
router.put("/:type/:property_id", auth, Controller.update);

// DELETE
router.delete("/:type/:property_id", auth, Controller.delete);

// CLOSE
router.put("/:type/:property_id/close", auth, Controller.close);

// GET ALL
router.get("/:type", auth, Controller.getAll);

// GET ONE
router.get("/:type/:property_id", auth, Controller.getOne);

// GET BY AGENT
router.get("/:type/agent/:agent_id", auth, Controller.getByAgent);

// GET BY LOCATION RADIUS
router.get("/:type/search/radius", auth, Controller.getByRadius);

module.exports = router;
