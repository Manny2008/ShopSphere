const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 8080;
const API_KEY = process.env.SHOPSPHERE_API_KEY;

app.use(express.json());

// Request monitoring log
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(
      `${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`
    );
  });
  next();
});
app.use(express.static(path.join(__dirname, "../frontend")));

const products = [
  { id: 1, name: "Wireless Headphones", price: 2499, stock: 50, category: "Electronics" },
  { id: 2, name: "Smart Watch", price: 3999, stock: 30, category: "Electronics" },
  { id: 3, name: "Running Shoes", price: 1999, stock: 40, category: "Fashion" },
  { id: 4, name: "Backpack", price: 999, stock: 60, category: "Accessories" },
  { id: 5, name: "Bluetooth Speaker", price: 1799, stock: 35, category: "Electronics" },
  { id: 6, name: "Mechanical Keyboard", price: 3499, stock: 25, category: "Electronics" },
  { id: 7, name: "Wireless Mouse", price: 1299, stock: 45, category: "Electronics" },
  { id: 8, name: "USB-C Charger", price: 899, stock: 70, category: "Electronics" },
  { id: 9, name: "Laptop Stand", price: 1499, stock: 30, category: "Electronics" },
  { id: 10, name: "Gaming Headset", price: 2999, stock: 20, category: "Electronics" },
  { id: 11, name: "Classic Hoodie", price: 1599, stock: 40, category: "Fashion" },
  { id: 12, name: "Casual T-Shirt", price: 799, stock: 80, category: "Fashion" },
  { id: 13, name: "Denim Jacket", price: 2499, stock: 25, category: "Fashion" },
  { id: 14, name: "Everyday Sneakers", price: 2299, stock: 35, category: "Fashion" },
  { id: 15, name: "Sunglasses", price: 999, stock: 50, category: "Fashion" },
  { id: 16, name: "Leather Wallet", price: 699, stock: 55, category: "Accessories" },
  { id: 17, name: "Travel Bottle", price: 599, stock: 65, category: "Accessories" },
  { id: 18, name: "Minimalist Watch", price: 1899, stock: 30, category: "Accessories" },
  { id: 19, name: "Cap", price: 499, stock: 60, category: "Accessories" },
  { id: 20, name: "Crossbody Bag", price: 1299, stock: 35, category: "Accessories" }
];

const orders = [];
let nextOrderId = 1;

app.get("/healthz", (req, res) => {
  res.status(200).json({ status: "healthy", service: "ShopSphere" });
});

app.get("/api", (req, res) => {
  res.json({ service: "ShopSphere API", status: "running" });
});

app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.get("/api/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.status(200).json(product);
});

// Public synthetic storefront checkout: validates all items server-side
app.post("/api/checkout", (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0 || items.length > products.length) {
    return res.status(400).json({ error: "Invalid order items" });
  }

  const validatedItems = [];
  const seen = new Set();

  for (const item of items) {
    const productId = Number(item.productId);
    const quantity = Number(item.quantity);

    if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ error: "Invalid product ID or quantity" });
    }

    if (seen.has(productId)) {
      return res.status(400).json({ error: "Duplicate product IDs are not allowed" });
    }
    seen.add(productId);

    const product = products.find(p => p.id === productId);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (product.stock < quantity) {
      return res.status(409).json({
        error: "Insufficient stock",
        productId,
        availableStock: product.stock
      });
    }

    validatedItems.push({
      productId,
      quantity,
      name: product.name,
      price: product.price
    });
  }

  const total = validatedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  for (const item of validatedItems) {
    const product = products.find(p => p.id === item.productId);
    product.stock -= item.quantity;
  }

  const order = {
    id: nextOrderId++,
    items: validatedItems,
    total,
    status: "CONFIRMED",
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json({
    message: "Synthetic order created successfully",
    order
  });
});

// API-key access control for order endpoints
function protectOrders(req, res, next) {
  if (!API_KEY) {
    console.error("SHOPSPHERE_API_KEY is not configured");
    return res.status(503).json({ error: "Order service security is not configured" });
  }

  const suppliedKey = req.get("x-api-key");

  if (!suppliedKey || suppliedKey !== API_KEY) {
    return res.status(401).json({ error: "Unauthorized access" });
  }

  next();
}

app.post("/api/orders", protectOrders, (req, res) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Order must contain at least one item" });
  }

  const validatedItems = [];

  for (const item of items) {
    const productId = Number(item.productId);
    const quantity = Number(item.quantity);

    if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity <= 0) {
      return res.status(400).json({ error: "Invalid product ID or quantity" });
    }

    const product = products.find(p => p.id === productId);

    if (!product) {
      return res.status(404).json({ error: "Product not found", productId });
    }

    const alreadyRequested = validatedItems
      .filter(item => item.productId === productId)
      .reduce((sum, item) => sum + item.quantity, 0);

    if (product.stock < quantity + alreadyRequested) {
      return res.status(409).json({
        error: "Insufficient stock",
        productId,
        availableStock: product.stock
      });
    }

    validatedItems.push({
      productId,
      quantity,
      name: product.name,
      price: product.price
    });
  }

  const total = validatedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  for (const item of validatedItems) {
    const product = products.find(p => p.id === item.productId);
    product.stock -= item.quantity;
  }

  const order = {
    id: nextOrderId++,
    items: validatedItems,
    total,
    status: "CONFIRMED",
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  res.status(201).json({
    message: "Synthetic order created successfully",
    order
  });
});

app.get("/api/orders", protectOrders, (req, res) => {
  res.status(200).json(orders);
});

app.get("/api/orders/:id", protectOrders, (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "Invalid order ID" });
  }

  const order = orders.find(o => o.id === id);

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  res.status(200).json(order);
});

app.use((err, req, res, next) => {
  console.error("Application error:", err.message);
  res.status(err.status || 500).json({
    error: err.status === 400 ? "Invalid request data" : "Internal server error"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ShopSphere server running on port ${PORT}`);
});
