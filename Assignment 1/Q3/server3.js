const express = require('express');
const app = express() ;
const path = require('path');
var filepath = path.join(__dirname,"public");

//Code looks shorter with express.

    app.use(express.static(filepath))

    app.get("/", (req,res) =>{
        filepath = path.join(__dirname,"main.html"); 
        res.sendFile(filepath) });

    app.get('/contact', (req,res) =>{
        filepath = path.join(__dirname, "contact.html"); 
        res.sendFile(filepath) });
    
    app.get('*',(req,res) =>{
        filepath = path.join(__dirname, "404.html"); 
        res.status(404);
        res.sendFile(filepath) });

    app.listen(3000, () => console.log("Server is running on port 3000."))
