function greeter(greeting) {
	// 'message' is not directly accessible (public/private pattern)
	var message = greeting;

	function setGreetings(newGreeting) {
		if (!newGreeting) throw new Error("saying nothing is not greeting");
		message = newGreeting;
	}

	function getGreetings() {
		return message;
	}

	function greet() {
		console.log(message);
	}
	// This function cannot be called
	function notPublic() {
		console.log("Go away");
	}
	return {
		set: setGreetings,
		get: getGreetings,
		greet: greet,
	};
}

try {
	greeter("hello").set();
} catch (e) {
	console.log(`Error: ${e.message}`);
}
