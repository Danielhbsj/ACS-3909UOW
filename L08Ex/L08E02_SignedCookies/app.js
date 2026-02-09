var express = require('express'),
    handlebars = require('express-handlebars').create({defaultLayout: 'main'}),
    cookieParser = require('cookie-parser'),
    credentials = require('./credentials');

var app = express();
app.use(cookieParser("one"));

app.engine('handlebars', handlebars.engine);
app.set('view engine', 'handlebars');

app.set('port', process.env.PORT || 3000);

app.get('/', function(req, res){
    res.cookie('car', 'Tesla', {signed: true, maxAge: 30000});// ~ a week
    res.render('home');
});


app.get('/cookieTest', function(req, res){
    var contextObj ={fcookie: req.signedCookies.car};
    console.log(req.signedCookies.car);
    res.render('cookieTest', contextObj);
});

app.listen(app.get('port'), function(){
    console.log('Express started on http://localhost:' + app.get('port') + '; press Ctrl-C to terminate');
});