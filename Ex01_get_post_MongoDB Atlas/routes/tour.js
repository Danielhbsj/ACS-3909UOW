const router = require("express").Router();
const Tour = require("../models/tour");

router.get("/one", (req, res) => {
	res.json({
		tours : [
			{ id: 0, name: 'Winnipeg', price: 99.99 },
			{ id: 1, name: 'Toronto', price: 149.95 },
		  ]
	});
});

router.post("/tour", (req, res) => {
	const tour = new Tour(req.body);
	console.log("Creating TOUR", req.body);
	tour.save((err, toDB) => {
		if (err) {
			return res.status(400).json({
				error: err,
			});
		}
		res.status(200).json({
			tour: toDB,
		});
	});
});

module.exports = router;
