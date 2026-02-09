// Import necessary modules
const express = require("express");
const bodyParser = require("body-parser");

// Create a new express application
const app = express();

// Use `body-parser` middleware to parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(__dirname + "/public"));

// Serve the form.html file
app.get("/", (req, res) => {
	res.sendFile(__dirname + "/public/form.html");
});

// Define a POST route to handle form submissions
app.post("/submit-form", (req, res) => {
	// The `req.body` will contain the URL-encoded form data
	console.log("Received form data:", req.body);

	// Here, handle the data, perhaps save it to a database or process it

	// Send a JSON response back to the client
	res.json({
		message: "Form data received successfully",
		receivedData: req.body,
	});
});

// Define the server port
const PORT = process.env.PORT || 3000;

// Have the app listen on the specified port and log when it's ready
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
