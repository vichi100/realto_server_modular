// services/commercialCustomer.service.js

const ComRentCust = require("../models/customer/commercialPropertyCustomerRent");
const ComBuyCust = require("../models/customer/commercialPropertyCustomerBuy");

const { encrypt } = require("../utils/encryption");
const masking = require("../utils/masking");
const geo = require("../utils/geo");
const uniqueId = require("../utils/helpers").uniqueId;

class CommercialCustomerService {

  getModel(type) {
    return type === "rent" ? ComRentCust : ComBuyCust;
  }

  async create(type, body) {
    const Model = this.getModel(type);

    body.customer_id = uniqueId();

    // Encrypt fields
    if (body.customer_details) {
      body.customer_details.name = encrypt(body.customer_details.name);
      body.customer_details.mobile1 = encrypt(body.customer_details.mobile1);
    }

    return Model.create(body);
  }

  async update(type, customer_id, body) {
    const Model = this.getModel(type);

    if (body.customer_details) {
      body.customer_details.name = encrypt(body.customer_details.name);
      body.customer_details.mobile1 = encrypt(body.customer_details.mobile1);
    }

    return Model.findOneAndUpdate(
      { customer_id },
      body,
      { new: true }
    );
  }

  async remove(type, customer_id) {
    const Model = this.getModel(type);
    return Model.findOneAndDelete({ customer_id });
  }

  async close(type, customer_id) {
    const Model = this.getModel(type);

    return Model.findOneAndUpdate(
      { customer_id },
      { customer_status: "closed" },
      { new: true }
    );
  }

  async getById(type, customer_id, agent_id) {
    const Model = this.getModel(type);
    const cust = await Model.findOne({ customer_id }).lean();

    return masking.customerMask(cust, agent_id);
  }

  async getAll(type, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find().lean();

    return list.map(c => masking.customerMask(c, agent_id));
  }

  async getByAgent(type, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find({ assigned_to: agent_id }).lean();

    return list.map(c => masking.customerMask(c, agent_id));
  }

  async getByRadius(type, lat, lng, radius, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find().lean();

    list = list
      .map(c => {
        const d = geo.distance(
          lat, lng,
          c.customer_location.latitude,
          c.customer_location.longitude
        );
        return { ...c, distance: d };
      })
      .filter(c => c.distance <= radius);

    return list.map(c => masking.customerMask(c, agent_id));
  }

  async convertToProperty(type, customer_id, payload) {
    const Model = this.getModel(type);
    const customer = await Model.findOne({ customer_id }).lean();
    if (!customer) return null;

    return {
      property_id: uniqueId(),
      flat_number: payload.flat_number,
      building_name: payload.building_name,
      main_text: payload.main_text,
      property_for: type === "rent" ? "Rent" : "Buy",
      created_from_customer: customer_id,
      created_by: payload.created_by
    };
  }
}

module.exports = new CommercialCustomerService();
