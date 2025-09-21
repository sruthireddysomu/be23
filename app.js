const express = require('express');
const app = express();
app.use(express.json());

// Welcome JSON → GET /welcome-json
app.get('/welcome-json', (req, res) => {
  res.json({ message: "Welcome to Express Backend!" });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
