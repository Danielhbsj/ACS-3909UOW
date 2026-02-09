const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, "public")));

// Configure body-parser to handle post requests
app.use(bodyParser.urlencoded({ extended: true }));

app.use(bodyParser.json());

// Serve the feedbackForm.html file
app.get("/", (req, res) => {
	res.sendFile(path.join(__dirname, "public", "/carPlateForm.html"));
});

// Handle form submissions and log them to the console
app.post("/submit-feedback", (req, res) => {
  console.log(req.body);
	res.send("Thank you for your feedback!");
});

// Start server on specified PORT
app.listen(PORT, () => {
	console.log(`Server is running on port ${PORT}`);
});
