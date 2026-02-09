const express = require("express");
const exphbs = require("express-handlebars");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3000;

// Set up Handlebars as the templating engine
app.engine("hbs", exphbs.engine({ extname: ".hbs", defaultLayout: "main" }));
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (CSS and images)
app.use(express.static(path.join(__dirname, "public")));

// Home route (First-Browser)
app.get("/", (req, res) => {
	res.render("home", {
		currency: {
			name: "Canadian dollars",
			abbrev: "CAD",
		},
		tours: [
			{ name: "Niagara Falls", price: "$99.95" },
			{ name: "Halifax", price: "$159.95" },
		],
		specialsUrl: "/january-specials",
		currencies: [],
	});
});

// Endpoint to handle GET request for /january-specials
app.get("/january-specials", (req, res) => {
	// Example response data
	const specials = {
		message: "January Specials!",
		deals: [
			{ name: "Niagara Falls", price: "$99.95" },
			{ name: "Halifax", price: "$159.95" },
		],
	};

	// Send the response as JSON
	//res.json(specials);

	// Render the special-offers.hbs template with the specials context
	res.render("special-offers", specials);
});

// Start the server
app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
