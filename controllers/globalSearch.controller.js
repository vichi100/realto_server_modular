// controllers/globalSearch.controller.js

const GlobalSearchService = require("../services/globalSearch.service");

class GlobalSearchController {

  async search(req, res, next) {
    try {
      const { keyword, lat, lng, radius } = req.query;
      const agent_id = req.user?.id;

      const results = await GlobalSearchService.performSearch(
        keyword,
        agent_id,
        lat ? parseFloat(lat) : null,
        lng ? parseFloat(lng) : null,
        radius ? parseFloat(radius) : null
      );

      res.json({ success: true, data: results });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new GlobalSearchController();
