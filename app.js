const express = require('express');
const morgan = require('morgan');

const productsRouter = require('./src/routes/products.routes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();

// Middleware
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Base route info
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API running. See /api/products and /api/health'
  });
});

// Routes
app.use('/api/products', productsRouter);

// Error handler (harus paling akhir)
app.use(errorHandler);

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
