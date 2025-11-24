// controllers/residentialProperty.controller.js

const ResidentialPropertyService = require("../services/residentialProperty.service");
const matchTrigger = require("../services/match.service");

class ResidentialPropertyController {

  async create(req, res, next) {
    try {
      const type = req.params.type; // rent | buy

      const property = await ResidentialPropertyService.create(type, req.body);

      // Fire match engine (async)
      matchTrigger.triggerJob("Residential " + (type === "rent" ? "Rent" : "Buy"));

      return res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const type = req.params.type;
      const { property_id } = req.params;

      const property = await ResidentialPropertyService.update(type, property_id, req.body);

      // Re-run matches
      matchTrigger.triggerJob("Residential " + (type === "rent" ? "Rent" : "Buy"));

      res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const type = req.params.type;
      const { property_id } = req.params;

      await ResidentialPropertyService.remove(type, property_id);

      res.json({ success: true, message: "Property deleted" });
    } catch (err) {
      next(err);
    }
  }

  async close(req, res, next) {
    try {
      const type = req.params.type;
      const { property_id } = req.params;

      const property = await ResidentialPropertyService.close(type, property_id);

      res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const type = req.params.type;
      const { property_id } = req.params;
      const agent_id = req.user?.id;

      const property = await ResidentialPropertyService.getById(type, property_id, agent_id);

      res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const type = req.params.type;
      const agent_id = req.user?.id;

      const data = await ResidentialPropertyService.getAll(type, agent_id);

      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getByAgent(req, res, next) {
    try {
      const type = req.params.type;
      const agent_id = req.params.agent_id;

      const data = await ResidentialPropertyService.getByAgent(type, agent_id);

      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getByRadius(req, res, next) {
    try {
      const type = req.params.type;

      const { lat, lng, radius } = req.query;
      const agent_id = req.user?.id;

      const data = await ResidentialPropertyService.getByRadius(
        type,
        parseFloat(lat),
        parseFloat(lng),
        parseFloat(radius),
        agent_id
      );

      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ResidentialPropertyController();
