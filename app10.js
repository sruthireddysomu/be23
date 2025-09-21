const express = require('express');
const app = express();
app.use(express.json());

let profiles = [];
let books = [{ id: 1, title: "Node.js Basics" }];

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

// 6. Delete Profile → DELETE /profile/:name
app.delete('/profile/:name', (req, res) => {
  const index = profiles.findIndex(p => p.name.toLowerCase() === req.params.name.toLowerCase());
  if (index === -1) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  profiles.splice(index, 1);
  res.json({ message: 'Profile deleted' });
});

// 7. List Books → GET /books
app.get('/books', (req, res) => {
  res.json(books);
});

// 8. Add Book → POST /books
app.post('/books', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Missing book title' });
  }
  const newBook = { id: books.length + 1, title };
  books.push(newBook);
  res.status(201).json({ message: 'Book added', book: newBook });
});

// 9. Update Book → PUT /books/:id
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Missing title' });
  }
  book.title = title;
  res.json({ message: 'Book updated', book });
});

// 10. Delete Book → DELETE /books/:id
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const index = books.findIndex(b => b.id === bookId);
  if (index === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }
  books.splice(index, 1);
  res.json({ message: 'Book deleted' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Express API running on port ${PORT}`));
