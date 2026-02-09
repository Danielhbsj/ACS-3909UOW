const express = require("express");
const exphbs = require("express-handlebars");
const app = express();
const path = require("path");
var vcolor = "";

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "hbs");

// Function to generate random colors 
function getRandomColor() {
  const colors = [
    "red", "blue", "green", "yellow", "magenta", "cyan", "purple", "orange", 
    "pink", "brown", "gray", "indigo", "violet", "turquoise", "lime", "beige"
];  // You can add more colors if needed
  const randomIndex = Math.floor(Math.random() * colors.length);
  return colors[randomIndex];
}

const hbs = exphbs.create({
  defaultLayout: "main3",
  extname: ".hbs",
  helpers: {
    queryone: function(name1, name2) {
      return name1 === name2;
    }
  }
});

app.engine("hbs", hbs.engine);

app.get("/", (req, res) => {
  // Log the entire query object to see if color is being passed correctly
  let color = req.query.color || "white";  // Default to white if no color is provided

  vcolor = req.originalUrl.substring(req.originalUrl.indexOf("=")+1);

  // If the color is "random", generate a random color
  if (req.query.random == "Random" || req.query.random == "random" || vcolor =="random" || vcolor =="Random"|| req.query.color == "Random" || req.query.color == "random") {
    color = getRandomColor();  // Random color if "Random" is selected
  }
  
  if(vcolor == ""){
    color = "white"; 
  }
  
  // Render the page with the selected color
  res.render("index", {
    color: color,  // Set the color dynamically in the template
    title: color + " page.",
    que: `/?color=${color}`, 
    que2: req.originalUrl,
    que3: `/?color=${color}&random=`,
    que4: "/?color=&random=Random",
    input: vcolor 
  });

  
});

app.listen(3000, () => console.log("Running on port 3000"));