// services/matchEngine/scoreEngine.js

module.exports = {
  // Price score (used for both rent & buy)
  calculatePriceScore(propertyPrice, customerBudget) {
    if (!propertyPrice || !customerBudget) return 0;

    const diff = Math.abs(propertyPrice - customerBudget);

    if (diff <= 5000) return 100;
    if (diff <= 20000) return 80;
    if (diff <= 50000) return 60;
    if (diff <= 100000) return 40;

    return 20;
  },

  // Residential: BHK sensitivity
  calculateBHKScore(propertyBHK, customerBHK) {
    if (!propertyBHK || !customerBHK) return 0;

    if (propertyBHK === customerBHK) return 100;
    if (Math.abs(propertyBHK - customerBHK) <= 1) return 70;
    return 40;
  },

  // Commercial: Size sensitivity
  calculateSizeScore(propertySize, requiredSize) {
    if (!propertySize || !requiredSize) return 0;

    const diff = Math.abs(propertySize - requiredSize);

    if (diff <= 100) return 100;
    if (diff <= 300) return 80;
    if (diff <= 800) return 60;
    return 40;
  },

  // Location distance score
  calculateDistanceScore(distance) {
    if (distance <= 1) return 100;
    if (distance <= 3) return 80;
    if (distance <= 7) return 60;
    if (distance <= 10) return 40;

    return 20;
  },

  // Combine scores
  finalScore(...scores) {
    return Math.round(
      (scores.reduce((a, b) => a + b, 0) / (scores.length * 100)) * 100
    );
  }
};
