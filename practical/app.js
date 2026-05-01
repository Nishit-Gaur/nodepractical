const express = require('express');
const app = express();
app.use(express.json());
let users = [];
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`Request received at: ${now}`);
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});
const buildResponse = (message) => ({ message, time: new Date().toISOString() });
app.get('/', (req, res) => res.json(buildResponse('Server Running')));
app.get('/users', (req, res) => res.json({ message: users, time: new Date().toISOString() }));
app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.json(buildResponse('User not found'));
  return res.json({ message: user, time: new Date().toISOString() });
});
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.json(buildResponse('Name and email are required'));
  if (users.some((u) => u.email === email)) return res.json(buildResponse('Duplicate email not allowed'));
  const user = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, name, email };
  users.push(user);
  return res.json(buildResponse('Operation successful'));
});
app.delete('/users/:id', (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);
  if (index === -1) return res.json(buildResponse('User not found'));
  users.splice(index, 1);
  return res.json(buildResponse('Operation successful'));
});
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.json(buildResponse('All fields required'));
  if (email === 'admin@gmail.com' && password === '1234') return res.json(buildResponse('Login Success'));
  return res.json(buildResponse('Invalid Credentials'));
});
app.listen(3000, () => console.log('Server Running on port 3000'));
