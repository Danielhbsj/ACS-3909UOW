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
		specialsUrl: "/february-specials",
		currencies: ["CAD", "GBP", "BTC"],
		title: "Travel Agency",
	});
});

// Endpoint to handle GET request for /february-specials
app.get("/february-specials", (req, res) => {
	// Example response data
	const specials = {
		title: "February Specials!",
		deals: [
			{ name: "Niagara Falls", discount: "%25 discount" },
			{ name: "Halifax", discount: "%25 discount" },
		],
		specialsUrl: "/february-specials",
		currencies: ["CAD", "GBP", "BTC"],
	};

	// Send the response as JSON
	//res.json(specials);

	// Render the special-offers.hbs template with the specials context
	res.render("special-offers", specials);
});

// Tours Route
app.get("/tours", (req, res) => {
	const canadianTours = [
		{ name: "Banff National Park Adventure", price: "$800" },
		{ name: "Niagara Falls Tour", price: "$500" },
		{ name: "Vancouver City Exploration", price: "$700" },
		{ name: "Toronto City Tour", price: "$600" },
		{ name: "Whistler Ski Trip", price: "$1200" },
		{ name: "Quebec City Cultural Experience", price: "$900" },
		{ name: "Jasper National Park Hike", price: "$750" },
		{ name: "Montreal Food Tour", price: "$550" },
		{ name: "Prince Edward Island Scenic Drive", price: "$650" },
		{ name: "Ottawa Parliament Tour", price: "$400" },
	];

	const data = {
		tours: canadianTours,
		title: "Tours",
		currencies: ["CAD", "USD"], // Canadian dollars and US dollars
		currency: { name: "CAD" },
		specialsUrl: "/february-specials",
	};

	res.render("tours", data);
});

// Start the server
app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});
