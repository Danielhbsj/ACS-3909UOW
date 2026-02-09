var express = require('express'),
    handlebars = require('express-handlebars').create({defaultLayout: 'main'}),
    credentials = require('./credentials'),
    sessions = require('express-session'),
    bodyParser = require('body-parser');

var app = express();
app.use(bodyParser.urlencoded({ extended: false }));

app.use(sessions({
    resave: true,
    saveUninitialized: false,
    secret: credentials.cookieSecret,
    cookie: {maxAge: 3600000},
}));

var unames = [];
var passwds = [];

app.engine('handlebars', handlebars.engine);
app.set('view engine', 'handlebars');

app.set('port', process.env.PORT || 3000);

app.get('/', function(req, res){
    res.render('login');
});

function checklogin (user, password) {
    var uPos = unames.indexOf(user);
    var pPos = passwds.indexOf(password);

    if (uPos >= 0 && pPos >= 0 && uPos == pPos) {
        return true;
    } else {
        return false;
    }
};

app.post('/processLogin', function(req, res){
    //Determine if user is registering
    if (req.body.buttonVar == 'login') {
        //check credentials
        if (checklogin(req.body.uname.trim(),req.body.pword.trim())) {
            req.session.userName = req.body.uname;
            res.redirect(303, 'home');
        } else {
            res.render('login',{message: 'Username or password was not valid. Try again'});
        }
    } else {
        res.redirect(303, 'register');
    }
});

app.post('/processReg', function(req, res){
    if (req.body.pword.trim() == req.body.pword2.trim()) {
        unames.push(req.body.uname);
        passwds.push(req.body.pword);
        req.session.userName = req.body.uname;
        res.redirect(303,'home');
    } else {
        res.render('register',{message: 'Passwords did not match. Try again'})
    }
});

app.get('/home', function(req, res) {
    if (req.session.userName) {
        res.render('home');
    } else {
        res.render('login',{message: 'Please login to access the home page'});
    }
});

app.get('/page2', function(req, res) {
    if (req.session.userName) {
        res.render('page2');
    } else {
        res.render('login',{message: 'Please login to access the second page'});
    }
});

app.get('/register', function(req, res) {
    res.render('register');
});

app.get('/logout', function(req, res) {
    delete req.session.userName;
    res.redirect(303,'/');
})

app.listen(app.get('port'), function(){
    console.log('Express started on http://localhost:' + app.get('port') + '; press Ctrl-C to terminate');
});
