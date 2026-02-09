var express = require('express'),
    handlebars = require('express-handlebars').create({defaultLayout: 'main'}),
    cookieParser = require('cookie-parser'),
    sessions = require('express-session'),
    bodyParser = require('body-parser'),
    https = require('https'),
    fs = require('fs'),
    md5 = require('md5'),
    mongoose = require('mongoose'),
    credentials = require('./credentials'),
    Users = require('./models/uCredentials.js');
// load env variables
const dotenv = require("dotenv");
    dotenv.config();

var app = express();
//db connection
mongoose
	.connect(process.env.MONGO_URI, {
		useUnifiedTopology: true,
		useNewUrlParser: true,
	})
	.then(() => console.log("DB Connected"));

mongoose.connection.on("error", (err) => {
	console.log(`DB connection error: ${err.message}`);
});

app.use(bodyParser.urlencoded({ extended: false }));

app.use(cookieParser(credentials.cookieSecret));
app.use(sessions({
    resave: true,
    saveUninitialized: false,
    secret: credentials.cookieSecret,
    cookie: {maxAge: 3600000},
}));

app.engine('handlebars', handlebars.engine);
app.set('view engine', 'handlebars');

app.set('port', process.env.PORT || 8080);//Changed because of video.

app.get('/', function(req, res){
    res.render('login');
});

function checklogin (req, res, user, password) {

    Users.findOne({uname: user}, function(err, foundUser) //contains the uname and pass from {uname: user} data
    {
          
        if (err) {
            console.log("Database error:", err);
            return res.render('login', { message: 'Error connecting to the database.' });
        }


        if (!foundUser) {
            // No user found with the given username
            return res.render('login', { message: 'Username or password do not match our records. Please try again or register if you are a new user!' });
        }

        // Step 3: check password and uname
        if(user === foundUser.uname && foundUser.pass === md5(password) ) {
            // Password or unname matches, set the session user
            req.session.userName = foundUser.uname;
            res.redirect(303, '/home'); // Redirect to home page after successful login
        } else{
            // Password or username doesn't match
            res.render('login', { message: 'Username or password do not match our records. Please try again or register if you are a new user!' });
        }
    });//you need to complete the implementation of this function

};

app.post('/processLogin', function(req, res){
    //Determine if user is registering
    if (req.body.buttonVar == 'login') {
        checklogin(req, res, req.body.uname.trim(), req.body.pword.trim())
    } else {
        res.redirect(303, 'register');
    }
});

app.post('/processReg', function(req, res){
    
    // Step 1: Get the registration data from the form submission
    const username = req.body.uname.trim();
    const password = req.body.pword.trim();

    // Step 2: Validate input data (simple validation)
    if (!username || !password) {
        return res.render('register', { message: 'Please provide both a username and a password.' });
    }

    //step 7: check for password
    if (req.body.pword.trim() !== req.body.pword2.trim()) {
        return res.render('register', { message: 'Please provide the same password' });
    }

    // Step 3: Check if the username already exists
    Users.findOne({ uname: username }, function(err, foundUser) {
        if (err) {
            console.log("Error checking username:", err);
            return res.render('register', { message: 'Error connecting to the database.' });
        }

        // If the username already exists, notify the user
        if (foundUser) {
            return res.render('register', { message: 'Username is already taken. Please choose another.' });
        }

        // Step 4: Create a new user document
        const newUser = new Users({
            uname: username,
            pass: md5(password)  // password encrypted for security.
        });

        // Step 5: Save the new user to the database
        newUser.save(function(err) {
            if (err) {
                console.log("Error saving user:", err);
                return res.render('register', { message: 'Error registering the user. Please try again.' });
            }

            // Step 6: Registration successful, redirect to login page or home page
            req.session.userName = username;
            res.redirect(303, '/home');
        }); // it will save the new registered uname and pword to DB.
    });//you need to implement this end point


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

process.on('unhandledRejection', error => {
    // Will print "unhandledRejection err is not defined"
    console.log('unhandledRejection', error.message);
});