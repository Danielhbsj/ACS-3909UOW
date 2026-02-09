// Your data that you want to send

function submitForm() {
	const formData = {
		key1: document.getElementById("key1").value,
		key2: document.getElementById("key2").value,
	};

	// Convert your data object into URL-encoded string
	const encodedData = new URLSearchParams(formData).toString();

	// Use fetch API to send the request
	fetch("http://localhost:3000/submit-form", {
		method: "POST",
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
		},
		body: encodedData, // The encoded form data
	})
		.then((response) => response.json()) // Parse JSON response, if applicable
		.then((data) => console.log(data))
		.catch((error) => console.error("Error:", error));
}
