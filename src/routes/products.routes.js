const express = require('express');
const router = express.Router();

const { products, getNextId } = require('../data/products.data');
const { successResponse, errorResponse } = require('../utils/apiResponse');
const { validateForCreate, validateForUpdate } = require('../middlewares/validateProduct');

/**
 * GET /api/products
 * GET all products
 */
router.get('/', (req, res) => {
  return successResponse(res, products, 'List products', 200);
});

/**
 * GET /api/products/:id
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return errorResponse(res, 'Product not found', 404);
  return successResponse(res, product, 'Product found', 200);
});

/**
 * POST /api/products
 * Create new product
 */
router.post('/', validateForCreate, (req, res) => {
  const { name, price, stock = 0 } = req.body;
  const newProduct = {
    id: getNextId(),
    name: name.trim(),
    price,
    stock
  };
  products.push(newProduct);
  return successResponse(res, newProduct, 'Product created', 201);
});

/**
 * PUT /api/products/:id
 * Full replace (expects name & price)
 */
router.put('/:id', validateForUpdate, (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return errorResponse(res, 'Product not found', 404);

  const { name, price, stock = products[index].stock } = req.body;
  products[index] = {
    id,
    name: name.trim(),
    price,
    stock
  };
  return successResponse(res, products[index], 'Product updated', 200);
});

/**
 * PATCH /api/products/:id
 * Partial update (only update provided fields)
 */
router.patch('/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) return errorResponse(res, 'Product not found', 404);

  const { name, price, stock } = req.body;
  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      return errorResponse(res, 'Field "name" must be a non-empty string', 400);
    }
    product.name = name.trim();
  }
  if (price !== undefined) {
    if (typeof price !== 'number' || Number.isNaN(price)) {
      return errorResponse(res, 'Field "price" must be a number', 400);
    }
    product.price = price;
  }
  if (stock !== undefined) {
    if (!Number.isInteger(stock) || stock < 0) {
      return errorResponse(res, 'Field "stock" must be an integer >= 0', 400);
    }
    product.stock = stock;
  }

  return successResponse(res, product, 'Product partially updated', 200);
});

/**
 * DELETE /api/products/:id
 */
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return errorResponse(res, 'Product not found', 404);
  const removed = products.splice(idx, 1)[0];
  // 204 No Content is fine too; here we return 200 but could use 204
  return successResponse(res, removed, 'Product deleted', 200);
});

/**
 * Crash test route (simulate server error) -> to test errorHandler
 * GET /api/products/crash/test
 */
router.get('/crash/test', (req, res) => {
  // intentionally cause a ReferenceError
  throw new Error('Simulated crash for testing error handler');
});

module.exports = router;
