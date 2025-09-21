const express = require('express');
const app = express();
app.use(express.json());

let profiles = [];

// 1. Welcome JSON → GET /welcome-json
app.get('/welcome-json', (req, res) => {
  res.json({ message: "Welcome to Express Backend!" });
});

// 2. Create Profile → POST /profile
app.post('/profile', (req, res) => {
  const { name, age } = req.body;
  if (!name || age === undefined) {
    return res.status(400).json({ error: 'Missing name or age' });
  }
  profiles.push({ name, age });
  res.status(201).json({ name, age, status: 'Profile created' });
});

// 3. Get Profile by Name → GET /profile/:name
app.get('/profile/:name', (req, res) => {
  const profile = profiles.find(p => p.name.toLowerCase() === req.params.name.toLowerCase());
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.json(profile);
});

// 4. List All Profiles → GET /profiles
app.get('/profiles', (req, res) => {
  res.json(profiles);
});

// 5. Update Profile Age → PUT /profile/:name
app.put('/profile/:name', (req, res) => {
  const profile = profiles.find(p => p.name.toLowerCase() === req.params.name.toLowerCase());
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  const { age } = req.body;
  if (age === undefined) {
    return res.status(400).json({ error: 'Missing age' });
  }
  profile.age = age;
  res.json({ message: 'Profile updated', profile });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Express API running on port ${PORT}`));
