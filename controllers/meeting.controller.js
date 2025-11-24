// controllers/meeting.controller.js

const MeetingService = require("../services/meeting.service");

class MeetingController {

  async create(req, res, next) {
    try {
      const created_by = req.user.id;

      const meeting = await MeetingService.create(req.body, created_by);

      res.json({ success: true, data: meeting });

    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const agent_id = req.user.id;

      const data = await MeetingService.getAll(agent_id);

      res.json({ success: true, data });

    } catch (err) {
      next(err);
    }
  }

  async getByAgent(req, res, next) {
    try {
      const { agent_id } = req.params;

      const data = await MeetingService.getByAgent(agent_id);

      res.json({ success: true, data });

    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const { meeting_id } = req.params;
      const agent_id = req.user.id;

      const meeting = await MeetingService.getById(meeting_id, agent_id);

      if (!meeting) {
        return res.status(404).json({
          success: false,
          message: "Meeting not found or not permitted",
        });
      }

      res.json({ success: true, data: meeting });

    } catch (err) {
      next(err);
    }
  }
}

module.exports = new MeetingController();
