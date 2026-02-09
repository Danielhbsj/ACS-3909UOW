//async error handling
try {
	setTimeout(function () {
		console.log("About to throw an error");
		throw new Error("Error thrown");
	}, 1000);
} catch (e) {
	console.log("I will never execute!");
}

//async error handling #2
console.log("I am outside the try block");
