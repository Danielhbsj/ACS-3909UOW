var express = require('express'),
    handlebars = require('express-handlebars').create({defaultLayout: 'main'}),
    cookieParser = require('cookie-parser');

var app = express();
app.use(cookieParser());

app.engine('handlebars', handlebars.engine);
app.set('view engine', 'handlebars');

app.set('port', process.env.PORT || 3000);

app.get('/', function(req, res){
    res.cookie('HelloCookie', 'FirstCookieValue1');//send the cookie to the client
    res.render('home');
});

app.get('/cookieTest', function(req, res){
    var contextObj ={fcookie: req.cookies.HelloCookie};//get the cookie from the client 
    res.render('cookieTest', contextObj); // render the page that includes the cookie
});

app.listen(app.get('port'), function(){
    console.log('Express started on http://localhost:' + app.get('port') + '; press Ctrl-C to terminate');
});