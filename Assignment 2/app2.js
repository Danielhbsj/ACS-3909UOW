const express = require("express");
const app = express() ;
const exphbs = require("express-handlebars");
const path = require("path");


app.use(express.static(path.join(__dirname, "public"))); 
 
app.engine("hbs", exphbs.engine({
	defaultLayout: "main2",        // Default layout
	extname: ".hbs",               // Use the .hbs extension
	layoutsDir: path.join(__dirname, 'views/layouts'),  // Directory for layout files
    partialsDir: path.join(__dirname, 'views/partials') // Directory for partials
  }));

app.set("view engine", "hbs"); 

app.get("/", (req,res)=>{ 
	res.render("home",{title:"Home"});
});

app.get("/lectures", (req,res)=>{ 
	res.render("lectures", {title:"Lectures"});
});

app.get("/grades", (req,res)=>{ 
	res.render("grades", {title:"Grades"});
});

app.get("/contact", (req,res)=>{ 
	res.render("contact",{title:"Contact"});
});




app.listen(3000, () => console.log("running on port 3000"));

