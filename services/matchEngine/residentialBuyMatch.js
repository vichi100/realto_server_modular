// services/matchEngine/residentialBuyMatch.js
const Score = require("./scoreEngine");

module.exports = function residentialBuyMatch(property, customer, distance) {
  return Score.finalScore(
    Score.calculatePriceScore(property.price, customer.budget),
    Score.calculateBHKScore(property.bhk, customer.bhk),
    Score.calculateDistanceScore(distance)
  );
};
