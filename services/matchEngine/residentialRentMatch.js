// services/matchEngine/residentialRentMatch.js
const Score = require("./scoreEngine");

module.exports = function residentialRentMatch(property, customer, distance) {
  return Score.finalScore(
    Score.calculatePriceScore(property.rent, customer.budget),
    Score.calculateBHKScore(property.bhk, customer.bhk),
    Score.calculateDistanceScore(distance)
  );
};
