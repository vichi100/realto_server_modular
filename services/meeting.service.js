// services/meeting.service.js

const Meeting = require("../models/system/meeting");
const uniqueId = require("../utils/helpers").uniqueId;

class MeetingService {

  async create(body, created_by) {
    const payload = {
      meeting_id: uniqueId(),
      created_by,
      created_at: new Date(),
      ...body
    };

    return Meeting.create(payload);
  }

  async getAll(agent_id) {
    return Meeting.find({
      $or: [
        { created_by: agent_id },
        { assigned_to: agent_id }
      ]
    }).sort({ created_at: -1 }).lean();
  }

  async getByAgent(agent_id) {
    return Meeting.find({
      $or: [
        { created_by: agent_id },
        { assigned_to: agent_id }
      ]
    }).sort({ meeting_date: 1 }).lean();
  }

  async getById(meeting_id, agent_id) {
    const meeting = await Meeting.findOne({ meeting_id }).lean();

    if (!meeting) return null;

    // Allow only creator or assigned agent
    if (
      meeting.created_by !== agent_id &&
      meeting.assigned_to !== agent_id
    ) {
      return null;
    }

    return meeting;
  }
}

module.exports = new MeetingService();
