const router = require("express").Router();
const Tour = require("../models/tour");

router.get("/", (req, res) => {
	res.json({
		tours : [
			{ id: 0, name: 'Winnipeg', price: 99.99 },
			{ id: 1, name: 'Toronto', price: 149.95 },
		  ]
	});
});

router.get("/getTours", (req, res) => {
	const tours = Tour.find()
	.then(tours => {
			res.json({tours: tours});
		}
	)
	.catch(err => console.log(err))
});

router.get("/:id", (req, res) => {
	const id = parseInt(req.params.id);
	console.log(`id = ${id}`);
	const tour = Tour.find()
	.then(tour => {
		const p = tour.find(p => p.id === id);
		if(!p) return res.status(410).json({ error: 'No such tour exists' })
		res.json({tour: p});
		}
	)
	.catch(err => console.log(err))
});
/* *********delete***************** */
router.delete("/:id", (req, res) => {
	const id = parseInt(req.params.id);
	console.log(`id = ${id}`);
	const tour = Tour.find()
	.then(tour => {
		const p = tour.find(p => p.id === id);
		if(!p) return res.status(410).json({ error: 'No such tour exists' })
		const tour2 = new Tour(p);//model
		tour2.deleteOne((err, toDB) => {
			if (err) {
				return res.status(400).json({
					error: err,
				});
			}
			res.status(200).json({
				tour: toDB,
			});
		});

		}
	)
	.catch(err => console.log(err))
});


/* *********post***************** */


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
