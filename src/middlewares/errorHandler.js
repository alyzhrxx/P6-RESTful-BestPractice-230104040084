const { errorResponse } = require('../utils/apiResponse');

function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err && err.stack ? err.stack : err);
  // jangan kirim stack di production — ini contoh praktikum
  return errorResponse(res, 'Internal Server Error', 500, { error: err && err.message ? err.message : String(err) });
}

module.exports = errorHandler;
