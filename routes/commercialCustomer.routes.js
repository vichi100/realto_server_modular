// routes/commercialCustomer.routes.js

const router = require("express").Router();
const Controller = require("../controllers/commercialCustomer.controller");
const auth = require("../middleware/auth.middleware");

// CREATE
router.post("/:type", auth, Controller.create);

// UPDATE
router.put("/:type/:customer_id", auth, Controller.update);

// DELETE
router.delete("/:type/:customer_id", auth, Controller.delete);

// CLOSE
router.put("/:type/:customer_id/close", auth, Controller.close);

// GET ALL
router.get("/:type", auth, Controller.getAll);

// GET ONE
router.get("/:type/:customer_id", auth, Controller.getOne);

// GET BY AGENT
router.get("/:type/agent/:agent_id", auth, Controller.getByAgent);

// GET BY RADIUS
router.get("/:type/search/radius", auth, Controller.getByRadius);

// CONVERT CUSTOMER → PROPERTY
router.post("/:type/:customer_id/convert", auth, Controller.convert);

module.exports = router;
