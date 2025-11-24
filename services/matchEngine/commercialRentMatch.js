// services/matchEngine/commercialRentMatch.js
const Score = require("./scoreEngine");

module.exports = function commercialRentMatch(property, customer, distance) {
  return Score.finalScore(
    Score.calculatePriceScore(property.rent, customer.budget),
    Score.calculateSizeScore(property.carpet_area, customer.required_size),
    Score.calculateDistanceScore(distance)
  );
};
