const fs = require('fs');
const path = require('path');
const Product = require('../models/product');

const dataFilePath = path.join(__dirname, '../data/data.json');

// Helper function to read products from data.json
const getProductsData = () => {
  const data = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(data);
};

// Helper function to save products to data.json
const saveProductsData = (data) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
};

// GET /products - Get all products
const getAllProducts = (req, res) => {
  try {
    const products = getProductsData();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error reading products data' });
  }
};

// GET /products/:id - Get a product by ID
const getProductById = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const products = getProductsData();
    const product = products.find((p) => p.id === id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching product' });
  }
};

// POST /products - Create a new product
const createProduct = (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || price === undefined || !category) {
      return res.status(400).json({
        message: 'Name, price, and category are required fields'
      });
    }

    const numericPrice = Number(price);
    if (isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({
        message: 'Price must be a valid positive number'
      });
    }

    const products = getProductsData();

    // Auto-generate new ID
    const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

    const newProduct = new Product(newId, name.trim(), numericPrice, category.trim());

    products.push(newProduct);
    saveProductsData(products);

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error creating product' });
  }
};

// PUT /products/:id - Update an existing product
const updateProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const { name, price, category } = req.body;

    if (!name && price === undefined && !category) {
      return res.status(400).json({
        message: 'At least one field (name, price, or category) is required to update'
      });
    }

    const products = getProductsData();
    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (name) {
      products[productIndex].name = name.trim();
    }

    if (price !== undefined) {
      const numericPrice = Number(price);
      if (isNaN(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          message: 'Price must be a valid positive number'
        });
      }
      products[productIndex].price = numericPrice;
    }

    if (category) {
      products[productIndex].category = category.trim();
    }

    saveProductsData(products);

    res.status(200).json(products[productIndex]);
  } catch (error) {
    res.status(500).json({ message: 'Error updating product' });
  }
};

// DELETE /products/:id - Delete a product
const deleteProduct = (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: 'Invalid product ID' });
    }

    const products = getProductsData();
    const productIndex = products.findIndex((p) => p.id === id);

    if (productIndex === -1) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];
    saveProductsData(products);

    res.status(200).json({
      message: 'Product deleted successfully',
      product: deletedProduct
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product' });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
