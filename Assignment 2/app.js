const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const fs = require('fs');
const path = require('path');
var prs = {};

app.engine('hbs', exphbs.engine({ defaultLayout: 'main' }));
app.set('view engine', 'hbs');
app.use(express.static(path.join(__dirname, 'public')));

// Read the browsers.json file synchronously
try {
  const data = fs.readFileSync(path.join(__dirname, 'browsers.json'), 'utf8');
  prs = JSON.parse(data);
} catch (err) {
  console.log('Error loading file');
}

// Redirect to the first browser page
app.get('/', (req, res) => {
  res.redirect('/First-Browser');
});

// Generate routes dynamically for each browser and provide a "Next" button
for (let index = 0; index < prs.length; index++) {
  let nexttitle = prs[index + 1] ? prs[index + 1].title : null;

  app.get('/' + prs[index].title, (req, res) => {
    res.render('page', {
      date: '('+String(prs[index].year)+')',
      title: prs[index].title,
      year: prs[index].year,
      description: prs[index].description,
      image: prs[index].image,
      number: index,
      nextTitle: nexttitle // Pass the title of the next browser for navigation
    }); 
  });
}

// Start the server
app.listen(3000, () => console.log('Server running on port 3000'));
