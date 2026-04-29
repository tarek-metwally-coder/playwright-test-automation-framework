const express = require('express');

const app = express();
app.use(express.json());

// in-memory DB
let users = [];
let products = [];
let orders = [];

// ---------------- USERS ----------------
app.post('/users', (req, res) => {
  const user = {
    id: Date.now(),
    ...req.body
  };

  users.push(user);
  res.status(201).json(user);
});

// ---------------- PRODUCTS ----------------
app.post('/products', (req, res) => {
  const product = {
    id: Date.now(),
    ...req.body
  };

  products.push(product);
  res.status(201).json(product);
});

// ---------------- ORDERS ----------------
app.post('/orders', (req, res) => {
  const { userId, productId } = req.body;

  if (!userId || !productId) {
    return res.status(400).json({ error: 'missing fields' });
  }

  const userExists = users.find(u => u.id === userId);
  const productExists = products.find(p => p.id === productId);

  if (!userExists || !productExists) {
    return res.status(404).json({ error: 'invalid user or product' });
  }

  const order = {
    id: Date.now(),
    userId,
    productId,
    status: 'created'
  };

  orders.push(order);

  res.status(201).json(order);
});

// ---------------- GET ORDERS ----------------
app.get('/orders', (req, res) => {
  res.json(orders);
});

app.get('/products',(req,res)=>{
  res.json(products);
});

app.get('/users',(req,res)=>{
  res.json(users);
});
// ---------------- START SERVER ----------------
app.listen(3000, () => {
  console.log('Mock API running on http://localhost:3000');
});