const db = require('../config/db');
const { sendSuccess } = require('../middlewares/responseHelper');

const getStats = (req, res) => {
  const stats = db.getStats();
  sendSuccess(res, 200, stats, 'Stats retrieved successfully');
};

module.exports = { getStats };