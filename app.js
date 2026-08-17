const express = require('express');
const productRouter = require('./routers/productRouter');
const logger = require('./middlewares/logger');

const app = express();

// Middlewares
app.use(express.json());
app.use(logger);

// Product Routes
app.use('/products', productRouter);

// 404 Handler for undefined routes
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

module.exports = app;
