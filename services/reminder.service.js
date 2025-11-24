// services/reminder.service.js

const Reminder = require("../models/system/reminder");
const uniqueId = require("../utils/helpers").uniqueId;

class ReminderService {

  async create(body, agent_id) {
    const data = {
      reminder_id: uniqueId(),
      created_by: agent_id,
      created_at: new Date(),
      ...body
    };

    return Reminder.create(data);
  }

  async getAll(agent_id) {
    return Reminder.find({
      $or: [
        { created_by: agent_id },
        { assigned_to: agent_id }
      ]
    })
      .sort({ reminder_date: 1 })
      .lean();
  }

  async getByAgent(agent_id) {
    return Reminder.find({
      $or: [
        { created_by: agent_id },
        { assigned_to: agent_id }
      ]
    })
      .sort({ reminder_date: 1 })
      .lean();
  }

  async getById(reminder_id, agent_id) {
    const r = await Reminder.findOne({ reminder_id }).lean();
    if (!r) return null;

    // Access check
    if (r.created_by !== agent_id && r.assigned_to !== agent_id) {
      return null;
    }

    return r;
  }

  async delete(reminder_id, agent_id) {
    const r = await Reminder.findOne({ reminder_id }).lean();
    if (!r) return null;

    if (r.created_by !== agent_id && r.assigned_to !== agent_id) {
      return null;
    }

    return Reminder.deleteOne({ reminder_id });
  }
}

module.exports = new ReminderService();
