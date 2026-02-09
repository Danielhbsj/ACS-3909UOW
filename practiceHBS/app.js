const express = require('express');
const expressHandlebars = require('express-handlebars');
const bodyParser = require('body-parser');
const app = express() ;

app.engine('handlebars', expressHandlebars.engine({ defaultLayout: false}));
app.set('view engine', "handlebars");

app.use(bodyParser.urlencoded({extended : false})); 

app.get('/:id/post/:postId', (req, res) => {
  const one = req.params;
  const two = req.params.postId; //for http://localhost:3000/99/post/78
  console.log(two); 
  console.log(one);//page keeps loading since no res.send();
  res.send("Hi") ; //a response needs to be sent unless it will not get the url // req.params is for get or post same style
});

app.get('/', (req,res) => {
  res.send("Google");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`\nnavigate to http://localhost:${port}\n`));

