const express = require("express");
const app = express();

// Middleware to log request time
app.use((req, res, next) => {
	console.log("Time:", Date.now());
	next();
});

// Route handler
app.get("/", (req, res) => {
	res.send("Hello, World!");
});

app.listen(3000, () => {
	console.log("Server is running on port 3000");
});


