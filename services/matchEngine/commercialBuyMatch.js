// services/matchEngine/commercialBuyMatch.js
const Score = require("./scoreEngine");

module.exports = function commercialBuyMatch(property, customer, distance) {
  return Score.finalScore(
    Score.calculatePriceScore(property.price, customer.budget),
    Score.calculateSizeScore(property.carpet_area, customer.required_size),
    Score.calculateDistanceScore(distance)
  );
};
