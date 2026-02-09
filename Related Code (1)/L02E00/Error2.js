// const { json } = require("express/lib/response");

// try {
// 	console.log("About to throw an error");
// 	errVar;
// } catch (e) {
// 	console.log("I will only execute if an error is thrown");
// 	console.log("Error caught: ", e.message);
// } finally {
// 	console.log("I will execute irrespective of an error thrown");
// }
//Another interesting example
let credValues = '{"userName":"Salah"}'; // assume this object was received from DB through server

try {
	let user = JSON.parse(credValues);
	if (!user.pass)
		throw new Error("incomplete credentials, password is missing");
} catch (e) {
	console.log("I will only execute if an error is thrown");
	console.log("Error in JSON object: ", e.message);
} finally {
	console.log("I will execute irrespective of an error thrown");
}
