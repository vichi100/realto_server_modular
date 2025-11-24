// services/commercialProperty.service.js

const ComRentProp = require("../models/property/commercialPropertyRent");
const ComBuyProp = require("../models/property/commercialPropertySell");

const { encrypt } = require("../utils/encryption");
const masking = require("../utils/masking");
const geo = require("../utils/geo");

class CommercialPropertyService {

  getModel(type) {
    return type === "rent" ? ComRentProp : ComBuyProp;
  }

  async create(type, body) {
    const Model = this.getModel(type);

    // Encrypt owner details
    if (body.owner_details) {
      body.owner_details.name = encrypt(body.owner_details.name);
      body.owner_details.mobile1 = encrypt(body.owner_details.mobile1);
    }

    return Model.create(body);
  }

  async update(type, property_id, body) {
    const Model = this.getModel(type);

    if (body.owner_details) {
      body.owner_details.name = encrypt(body.owner_details.name);
      body.owner_details.mobile1 = encrypt(body.owner_details.mobile1);
    }

    return Model.findOneAndUpdate({ property_id }, body, { new: true });
  }

  async remove(type, property_id) {
    const Model = this.getModel(type);
    return Model.findOneAndDelete({ property_id });
  }

  async close(type, property_id) {
    const Model = this.getModel(type);
    return Model.findOneAndUpdate(
      { property_id },
      { property_status: "closed" },
      { new: true }
    );
  }

  async getById(type, property_id, agent_id) {
    const Model = this.getModel(type);
    const property = await Model.findOne({ property_id }).lean();

    return masking.propertyMask(property, agent_id);
  }

  async getAll(type, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find().lean();

    return list.map((p) => masking.propertyMask(p, agent_id));
  }

  async getByAgent(type, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find({ assigned_to: agent_id }).lean();

    return list.map((p) => masking.propertyMask(p, agent_id));
  }

  async getByRadius(type, lat, lng, radius, agent_id) {
    const Model = this.getModel(type);
    let list = await Model.find().lean();

    list = list
      .map((p) => {
        const d = geo.distance(
          lat,
          lng,
          p.property_address.latitude,
          p.property_address.longitude
        );
        return { ...p, distance: d };
      })
      .filter((p) => p.distance <= radius);

    return list.map((p) => masking.propertyMask(p, agent_id));
  }
}

module.exports = new CommercialPropertyService();
