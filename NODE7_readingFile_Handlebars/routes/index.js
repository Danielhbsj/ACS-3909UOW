var fs = require("fs");

var getHistory = function (id, callbackFunc) {
	if (!id) id = "Natural-1";
	fs.readFile("natureSource.json", function (err, data) {
		var naturalInfo = JSON.parse(data);
		console.log(naturalInfo[id]);
		callbackFunc(naturalInfo[id]);
	});
};

exports.api = function (req, res) {
	getHistory(req.query.naturalDrug, function (plant) {
		res.render("home", plant);
	});
};
