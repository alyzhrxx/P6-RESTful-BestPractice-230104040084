const { errorResponse } = require('../utils/apiResponse');

function validateForCreate(req, res, next) {
  const { name, price } = req.body;
  const errors = [];

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push('Field "name" is required and must be a non-empty string.');
  }
  if (price === undefined || typeof price !== 'number' || Number.isNaN(price)) {
    errors.push('Field "price" is required and must be a number.');
  }

  if (errors.length) {
    return errorResponse(res, 'Validation failed', 400, { errors });
  }
  next();
}

function validateForUpdate(req, res, next) {
  // For PUT we expect both name and price (full replacement)
  const { name, price } = req.body;
  const errors = [];
  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push('Field "name" is required and must be a non-empty string.');
  }
  if (price === undefined || typeof price !== 'number' || Number.isNaN(price)) {
    errors.push('Field "price" is required and must be a number.');
  }
  if (errors.length) {
    return errorResponse(res, 'Validation failed', 400, { errors });
  }
  next();
}

module.exports = { validateForCreate, validateForUpdate };
