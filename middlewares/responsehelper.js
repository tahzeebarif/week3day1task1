const sendSuccess = (res, statusCode, data, message = 'Success') => {
  res.status(statusCode).json({ success: true, message, data });
};

const sendError = (res, statusCode, message = 'Error', data = null) => {
  res.status(statusCode).json({ success: false, message, data });
};

module.exports = { sendSuccess, sendError };