// middleware/decrypt.middleware.js
module.exports = (fields = []) => {
  return (req, res, next) => {
    try {
      fields.forEach((field) => {
        if (req.body[field]) {
          req.body[field] = String(req.body[field]).trim();
        }
      });
      next();
    } catch (err) {
      next(err);
    }
  };
};
