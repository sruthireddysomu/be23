const express = require('express');
const app = express();
app.use(express.json());

let profiles = [];

// POST /profile → Create profile
app.post('/profile', (req, res) => {
  const { name, age } = req.body;
  if (!name || age === undefined) {
    return res.status(400).json({ error: 'Missing name or age' });
  }
  profiles.push({ name, age });
  res.status(201).json({ name, age, status: 'Profile created' });
});

// GET /profile/:name → Retrieve profile by name
app.get('/profile/:name', (req, res) => {
  const profile = profiles.find(p => p.name.toLowerCase() === req.params.name.toLowerCase());
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`👤 Profile API running on port ${PORT}`));
