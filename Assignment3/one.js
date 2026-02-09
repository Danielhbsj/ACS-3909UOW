var cookieparser = require('cookie-parser');
var express = require('express');
var credential = require('./credential');

var app= express() ;

app.use(cookieparser(credential.cookieSecret));

app.get('/', (req,res) => {
    res.cookie('MySignedCookie','3125008SignedCookie',{signed:true,maxAge:1204800501});
    res.send("Welcome to page!!");
})

app.get('/cookieShow', (req,res) =>{
    res.send("Hi, " + req.signedCookies.MySignedCookie);
})

app.listen(3000,()=> 
    {console.log("running on http://localhost:3000");}
); 