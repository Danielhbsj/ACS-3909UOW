const express = require("express");
const app = express();

const bodyParser = require("body-parser");

// Parse JSON bodies
app.use(bodyParser.json());

// Parse URL-encoded bodies
app.use(bodyParser.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
	console.log(req.body); // Access parsed data
	res.send("Data Received!");
});

app.listen(3000, () => {
	console.log("Server is running on port 3000");
});
