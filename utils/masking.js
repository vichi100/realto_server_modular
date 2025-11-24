// utils/masking.js

const { decrypt } = require("./encryption");

module.exports = {

  // PROPERTY MASKING
  propertyMask(property, agent_id) {
    if (!property) return property;

    const isAdminView = !agent_id;
    const allowed =
      isAdminView ||
      property.assigned_to === agent_id ||
      property.created_by === agent_id;

    const mask = (val) => {
      if (!val) return "";
      if (typeof val !== "string") return "";
      if (val.length <= 2) return "*".repeat(val.length);
      return val.slice(0, 2) + "*".repeat(val.length - 2);
    };

    // Owner details masking
    if (property.owner_details) {
      const od = property.owner_details;

      if (allowed) {
        // Decrypt owner info for allowed agent/admin
        od.name = decrypt(od.name);
        od.mobile1 = decrypt(od.mobile1);
      } else {
        // Mask for other agents
        od.name = mask(decrypt(od.name));
        od.mobile1 = mask(decrypt(od.mobile1));
      }
    }

    return property;
  },

  // CUSTOMER MASKING
  customerMask(customer, agent_id) {
    if (!customer) return customer;

    const isAdminView = !agent_id;
    const allowed =
      isAdminView ||
      customer.assigned_to === agent_id ||
      customer.created_by === agent_id;

    const mask = (val) => {
      if (!val) return "";
      if (typeof val !== "string") return "";
      if (val.length <= 2) return "*".repeat(val.length);
      return val.slice(0, 2) + "*".repeat(val.length - 2);
    };

    // Customer details masking
    if (customer.customer_details) {
      const cd = customer.customer_details;

      if (allowed) {
        cd.name = decrypt(cd.name);
        cd.mobile1 = decrypt(cd.mobile1);
      } else {
        cd.name = mask(decrypt(cd.name));
        cd.mobile1 = mask(decrypt(cd.mobile1));
      }
    }

    return customer;
  }
};
