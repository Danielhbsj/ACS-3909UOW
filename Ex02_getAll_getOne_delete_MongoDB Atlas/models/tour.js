const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const tourSchema = new Schema({
	id: Number,
	name: String,
	price: Number,
});

module.exports = mongoose.model("Tour", tourSchema);
