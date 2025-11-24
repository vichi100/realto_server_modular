// controllers/commercialProperty.controller.js

const CommercialPropertyService = require("../services/commercialProperty.service");
const matchTrigger = require("../services/match.service");

class CommercialPropertyController {

  async create(req, res, next) {
    try {
      const type = req.params.type; // rent | buy

      const property = await CommercialPropertyService.create(type, req.body);

      // Trigger match engine
      matchTrigger.triggerJob("Commercial " + (type === "rent" ? "Rent" : "Buy"));

      return res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const { type, property_id } = req.params;

      const property = await CommercialPropertyService.update(type, property_id, req.body);

      // Re-run matches
      matchTrigger.triggerJob("Commercial " + (type === "rent" ? "Rent" : "Buy"));

      return res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const { type, property_id } = req.params;

      await CommercialPropertyService.remove(type, property_id);

      res.json({ success: true, message: "Property deleted" });
    } catch (err) {
      next(err);
    }
  }

  async close(req, res, next) {
    try {
      const { type, property_id } = req.params;

      const property = await CommercialPropertyService.close(type, property_id);

      res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const { type, property_id } = req.params;

      const property = await CommercialPropertyService.getById(type, property_id, req.user?.id);

      res.json({ success: true, data: property });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const type = req.params.type;

      const list = await CommercialPropertyService.getAll(type, req.user?.id);

      res.json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  async getByAgent(req, res, next) {
    try {
      const { type, agent_id } = req.params;

      const list = await CommercialPropertyService.getByAgent(type, agent_id);

      res.json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  async getByRadius(req, res, next) {
    try {
      const type = req.params.type;
      const { lat, lng, radius } = req.query;

      const list = await CommercialPropertyService.getByRadius(
        type,
        parseFloat(lat),
        parseFloat(lng),
        parseFloat(radius),
        req.user?.id
      );

      res.json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CommercialPropertyController();
