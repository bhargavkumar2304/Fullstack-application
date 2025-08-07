const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// In-memory storage
const submissions = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Render the form page
app.get('/', (req, res) => {
  res.render('form', { error: null });
});

// Handle form submission with server-side validation
app.post('/submit', (req, res) => {
  const { name, email, age, message } = req.body;

  // Simple validation
  if (!name || !email || !age || !message) {
    return res.render('form', { error: 'All fields are required!' });
  }

  if (!email.includes('@')) {
    return res.render('form', { error: 'Invalid email address!' });
  }

  if (isNaN(age) || age < 18) {
    return res.render('form', { error: 'Age must be a number and at least 18.' });
  }

  // Save submission
  submissions.push({ name, email, age, message });

  // Render thank-you page with submitted data
  res.render('thankyou', { name, email, age, message });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
