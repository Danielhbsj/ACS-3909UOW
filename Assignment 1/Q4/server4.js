const express = require("express");
const bd = require("body-parser");
const path = require("path");
const app = express();
const exphbs = require("express-handlebars"); 

const hbs = exphbs.create({
    extname:".hbs",
    defaultLayout: null,
    helpers: {
    equalWaiver: function (text, waiv) {
        return text == waiv ;
    },
    equalPerm: function(text,perm){
        return text == perm ;
    }
}
});

app.set('view engine', 'hbs');

app.engine("hbs",hbs.engine);

var number = "";
var name = "" ;
var firstDigit = 0;
var lastDigit = 0 ;
const waivers = ["","Prerequisite Waiver","Corequisite Waiver","Time Conflict Waiver","Section Restriction Rule Waiver"];
const permission = ["","Permission to Audit Course Section","Faculty Consent/Student Petition","Register Off Waitlist","Register Late (After Add/Drop)","Registration Over Capacity"];


app.use(bd.json()); 
app.use(bd.urlencoded({ extended: true }));

// Serve the permissionForm.html page
app.get('/', (req, res) => { 
    res.sendFile(path.join(__dirname, "/permissionForm.html"));
}); 

// Process the form data
app.post('/process-form', (req, res) => {
    name = req.body.studentName;
    number = req.body.studentNumber;

    // Calculate the first and last digit
    firstDigit = ((number[0] % 4) + 1); 
    lastDigit = ((number[(number.length-1)] % 5) + 1); 

    // Log the results
    console.log("\nFull name: " + name);
    console.log("\nStudent number: " + number);
    console.log("\nWaiver: " + waivers[firstDigit]);
    console.log("\nPermission: " + permission[lastDigit]);

    res.render("box.hbs",{name:String(name), number:number, waiver:waivers[firstDigit], permission:permission[lastDigit]});//new

    //I wrote values in the StudentNumber and name in the HTML, I was told it is okay.
    
});



app.listen(3000, () => { console.log("Running on port 3000") });