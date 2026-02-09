//app.js
const bodyParser = require("body-parser");
const express = require("Express");
const app = express();
// import mongoose
const mongoose = require("mongoose");
// load env variables
const dotenv = require("dotenv");
dotenv.config();

//db connection
mongoose
	.connect(process.env.MONGO_URI, {
		useUnifiedTopology: true,
		useNewUrlParser: true,
	})
	.then(() => console.log("DB Connected"));

mongoose.connection.on("error", (err) => {
	console.log(`DB connection error: ${err.message}`);
});

const tourRoutes = require("./routes/tour");
app.use(bodyParser.json());

app.use("/", tourRoutes);//middleware

const port = process.env.PORT || 8080;
app.listen(port, function () {
	console.log(
		"Express started on http://localhost:" +
			port +
			"; press Ctrl-C to terminate"
	);
});
