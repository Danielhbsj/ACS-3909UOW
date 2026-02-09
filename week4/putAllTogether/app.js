const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(express.static(path.join(__dirname, "public"))); // Serve static files from the "public" directory
app.use(bodyParser.json()); // Parse JSON request bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded form data

// Routes
app.get("/", (req, res) => {
	res.sendFile(path.join(__dirname, "public", "index.html")); // Serve the HTML file
});

app.post("/submit", (req, res) => {
	console.log(req.body); // Log the submitted data
	res.json({ message: "Data Received!", data: req.body }); // Send a JSON response
});

// Start server
app.listen(3000, () => {
	console.log("Server is running on http://localhost:3000");
});
