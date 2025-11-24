// controllers/commercialCustomer.controller.js

const CommercialCustomerService = require("../services/commercialCustomer.service");
const matchTrigger = require("../services/match.service");

class CommercialCustomerController {

  async create(req, res, next) {
    try {
      const { type } = req.params;

      const customer = await CommercialCustomerService.create(type, req.body);

      // Trigger commercial match engine
      matchTrigger.triggerJob("Commercial " + (type === "rent" ? "Rent" : "Buy"));

      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const { type, customer_id } = req.params;

      const customer = await CommercialCustomerService.update(type, customer_id, req.body);

      matchTrigger.triggerJob("Commercial " + (type === "rent" ? "Rent" : "Buy"));

      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const { type, customer_id } = req.params;

      await CommercialCustomerService.remove(type, customer_id);

      res.json({ success: true, message: "Customer deleted" });
    } catch (err) {
      next(err);
    }
  }

  async close(req, res, next) {
    try {
      const { type, customer_id } = req.params;

      const customer = await CommercialCustomerService.close(type, customer_id);

      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const { type, customer_id } = req.params;

      const customer = await CommercialCustomerService.getById(type, customer_id, req.user?.id);

      res.json({ success: true, data: customer });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const { type } = req.params;

      const list = await CommercialCustomerService.getAll(type, req.user?.id);

      res.json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  async getByAgent(req, res, next) {
    try {
      const { type, agent_id } = req.params;

      const list = await CommercialCustomerService.getByAgent(type, agent_id);

      res.json({ success: true, data: list });
    } catch (err) {
      next(err);
    }
  }

  async getByRadius(req, res, next) {
    try {
      const { type } = req.params;
      const { lat, lng, radius } = req.query;

      const list = await CommercialCustomerService.getByRadius(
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

  async convert(req, res, next) {
    try {
      const { type, customer_id } = req.params;

      const converted = await CommercialCustomerService.convertToProperty(
        type,
        customer_id,
        req.body
      );

      res.json({ success: true, data: converted });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CommercialCustomerController();
