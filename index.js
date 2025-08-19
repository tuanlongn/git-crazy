const express = require('express');
const _ = require('lodash');

const app = express();
const PORT = 3000;

// User management system
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' }
];

// Complex business logic for user validation
function validateUser(user) {
  if (!user.name || user.name.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters' };
  }
  
  if (!user.email || !user.email.includes('@')) {
    return { valid: false, error: 'Invalid email format' };
  }
  
  if (!user.role || !['admin', 'user', 'moderator'].includes(user.role)) {
    return { valid: false, error: 'Invalid role' };
  }
  
  return { valid: true };
}

// Calculate user permissions based on role and other factors
function calculatePermissions(user) {
  const basePermissions = {
    read: true,
    write: false,
    delete: false,
    admin: false
  };
  
  if (user.role === 'admin') {
    return { ...basePermissions, write: true, delete: true, admin: true };
  } else if (user.role === 'moderator') {
    return { ...basePermissions, write: true, delete: false };
  }
  
  return basePermissions;
}

app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const permissions = calculatePermissions(user);
  res.json({ ...user, permissions });
});

app.post('/users', (req, res) => {
  const validation = validateUser(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }
  
  const newUser = {
    id: Math.max(...users.map(u => u.id)) + 1,
    ...req.body
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const validation = validateUser(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }
  
  users[userIndex] = { ...users[userIndex], ...req.body };
  res.json(users[userIndex]);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log('Application started successfully');
});

module.exports = app;