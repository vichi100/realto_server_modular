// services/globalSearch.service.js

const ResRentProp = require("../models/property/residentialPropertyRent");
const ResBuyProp = require("../models/property/residentialPropertySell");
const ComRentProp = require("../models/property/commercialPropertyRent");
const ComBuyProp = require("../models/property/commercialPropertySell");

const ResRentCust = require("../models/customer/residentialPropertyCustomerRent");
const ResBuyCust = require("../models/customer/residentialPropertyCustomerBuy");
const ComRentCust = require("../models/customer/commercialPropertyCustomerRent");
const ComBuyCust = require("../models/customer/commercialPropertyCustomerBuy");

const masking = require("../utils/masking");
const geo = require("../utils/geo");

class GlobalSearchService {

  async searchCollections(keyword) {
    const like = new RegExp(keyword, "i");

    const results = [];

    // Search properties
    results.push(...await ResRentProp.find({ "property_address.main_text": like }).lean());
    results.push(...await ResBuyProp.find({ "property_address.main_text": like }).lean());
    results.push(...await ComRentProp.find({ "property_address.main_text": like }).lean());
    results.push(...await ComBuyProp.find({ "property_address.main_text": like }).lean());

    // Search customers
    results.push(...await ResRentCust.find({ "customer_location.main_text": like }).lean());
    results.push(...await ResBuyCust.find({ "customer_location.main_text": like }).lean());
    results.push(...await ComRentCust.find({ "customer_location.main_text": like }).lean());
    results.push(...await ComBuyCust.find({ "customer_location.main_text": like }).lean());

    return results;
  }

  scoreResult(item, keyword) {
    const text = (item.property_address?.main_text || item.customer_location?.main_text || "").toLowerCase();
    const key = keyword.toLowerCase();

    if (text.startsWith(key)) return 100;
    if (text.includes(key)) return 70;
    return 40;
  }

  async performSearch(keyword, agent_id, lat, lng, radius) {
    const rawResults = await this.searchCollections(keyword);

    let enriched = rawResults.map((item) => {
      const isProperty = !!item.property_id;
      const isCustomer = !!item.customer_id;

      // Select lat/lng
      const loc = isProperty ? item.property_address : item.customer_location;

      let distance = 9999;
      if (lat && lng && loc?.latitude && loc?.longitude) {
        distance = geo.distance(lat, lng, loc.latitude, loc.longitude);
      }

      return {
        ...item,
        distance,
        relevance: this.scoreResult(item, keyword),
        _isProperty: isProperty,
        _isCustomer: isCustomer
      };
    });

    // Filter by radius if applicable
    if (radius) {
      enriched = enriched.filter(r => r.distance <= radius);
    }

    // Sort by highest score + nearest
    enriched.sort((a, b) => {
      if (b.relevance === a.relevance) return a.distance - b.distance;
      return b.relevance - a.relevance;
    });

    // Mask results
    return enriched.map(r => {
      if (r._isProperty) return masking.propertyMask(r, agent_id);
      return masking.customerMask(r, agent_id);
    });
  }
}

module.exports = new GlobalSearchService();
