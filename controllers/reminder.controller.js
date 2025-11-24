// controllers/reminder.controller.js

const ReminderService = require("../services/reminder.service");

class ReminderController {

  async create(req, res, next) {
    try {
      const agent_id = req.user.id;

      const reminder = await ReminderService.create(req.body, agent_id);

      res.json({ success: true, data: reminder });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const agent_id = req.user.id;

      const reminders = await ReminderService.getAll(agent_id);

      res.json({ success: true, data: reminders });
    } catch (err) {
      next(err);
    }
  }

  async getByAgent(req, res, next) {
    try {
      const { agent_id } = req.params;

      const reminders = await ReminderService.getByAgent(agent_id);

      res.json({ success: true, data: reminders });
    } catch (err) {
      next(err);
    }
  }

  async getOne(req, res, next) {
    try {
      const { reminder_id } = req.params;

      const reminder = await ReminderService.getById(reminder_id, req.user.id);

      if (!reminder)
        return res.status(404).json({ success: false, message: "Reminder not found" });

      res.json({ success: true, data: reminder });
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      const { reminder_id } = req.params;

      const deleted = await ReminderService.delete(reminder_id, req.user.id);

      if (!deleted)
        return res.status(403).json({
          success: false,
          message: "Not allowed or reminder not found"
        });

      res.json({ success: true, message: "Deleted successfully" });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ReminderController();
