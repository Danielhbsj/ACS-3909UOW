const express = require('express');
const app = express();

// Middleware to parse incoming JSON data
app.use(express.json());

// Example of a POST request handler that could interact with a database
app.post('/submit', (req, res) => {
  const { name, age } = req.body;

  // Normally, here you would insert data into the database
  // For example, using MongoDB or MySQL:
  // db.collection('users').insertOne({ name, age });

  console.log(`Received name: ${name}, age: ${age}`);
  res.send('Data received and would be saved to the database');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});