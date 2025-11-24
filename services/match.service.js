// services/match.service.js

const ResidentialRentMatch = require("./matchEngine/residentialRentMatch");
const ResidentialBuyMatch = require("./matchEngine/residentialBuyMatch");
const CommercialRentMatch = require("./matchEngine/commercialRentMatch");
const CommercialBuyMatch = require("./matchEngine/commercialBuyMatch");

const ResRentMatchModel = require("../models/match/residentialRentPropertyMatch");
const ResBuyMatchModel = require("../models/match/residentialBuyPropertyMatch");
const ComRentMatchModel = require("../models/match/commercialRentPropertyMatch");
const ComBuyMatchModel = require("../models/match/commercialBuyPropertyMatch");

const geo = require("../utils/geo");

class MatchService {
  getModel(type) {
    return {
      "Residential Rent": ResRentMatchModel,
      "Residential Buy": ResBuyMatchModel,
      "Commercial Rent": ComRentMatchModel,
      "Commercial Buy": ComBuyMatchModel,
    }[type];
  }

  getEngine(type) {
    return {
      "Residential Rent": ResidentialRentMatch,
      "Residential Buy": ResidentialBuyMatch,
      "Commercial Rent": CommercialRentMatch,
      "Commercial Buy": CommercialBuyMatch,
    }[type];
  }

  async run(type, properties, customers) {
    const Model = this.getModel(type);
    const Engine = this.getEngine(type);

    await Model.deleteMany({}); // reset old matches

    const matches = [];

    for (const property of properties) {
      for (const customer of customers) {
        const distance = geo.distance(
          property.property_address.latitude,
          property.property_address.longitude,
          customer.customer_location.latitude,
          customer.customer_location.longitude
        );

        if (distance > 10) continue;

        const score = Engine(property, customer, distance);

        if (score >= 60) {
          matches.push({
            property_id: property.property_id,
            customer_id: customer.customer_id,
            score,
            distance
          });
        }
      }
    }

    if (matches.length) {
      await Model.insertMany(matches);
    }

    return matches;
  }

  async triggerJob(type) {
    console.log(`🔁 Triggering match job: ${type}`);
    // You can later hook your job runner here
  }
}

module.exports = new MatchService();
