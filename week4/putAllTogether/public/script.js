document.getElementById("dataForm").addEventListener("submit", function (e) {
	e.preventDefault(); // Prevent the default form submission

	// Get form data
	const formData = new FormData(this);

	// Convert FormData to JSON
	const jsonData = {};
	formData.forEach((value, key) => {
		jsonData[key] = value;
	});

	// Send data to the server
	fetch("/submit", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(jsonData),
	})
		.then((response) => response.json())
		.then((data) => {
			// Display the server response
			document.getElementById("responseMessage").textContent = data.message;
		})
		.catch((error) => {
			console.error("Error:", error);
		});
});
