const express = require('express');
const app = express();
app.use(express.json());

// User Profile → POST /profile
app.post('/profile', (req, res) => {
  const { name, age } = req.body;
  if (!name || age === undefined) {
    return res.status(400).json({ error: 'Missing name or age' });
  }
  res.status(201).json({ name, age, status: 'Profile created' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`👤 User Profile API running on port ${PORT}`));
