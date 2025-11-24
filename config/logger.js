// config/logger.js
const moment = require("moment");

function log(message, level = "info") {
  const timestamp = moment().format("YYYY-MM-DD HH:mm:ss");
  console.log(`[${level.toUpperCase()}] ${timestamp}: ${message}`);
}

module.exports = log;
