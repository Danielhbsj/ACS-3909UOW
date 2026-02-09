// Import necessary modules
const http = require("http"); // Module to create an HTTP server
const fs = require("fs"); // Module to interact with the file system
const path = require("path"); // Module to handle and transform file paths

// Define a mapping of file extensions to their corresponding content types
const mimeTypes = {
	".html": "text/html",
	".css": "text/css",
	".js": "text/javascript",
	".json": "application/json",
	".png": "image/png",
	".jpg": "image/jpeg",
	".gif": "image/gif",
	".svg": "image/svg+xml",
};

// Create an HTTP server
const server = http.createServer((req, res) => {
	// Get the file extension from the file path
	let extname = path.extname(req.url);
	console.log(`extname is ${extname}`);
	// Determine the base directory based on the file extension
	let baseDir = "public"; // Default directory for HTML and other files
	if (extname === ".css") {
		baseDir = path.join("public", "css"); // CSS files are in public/css
	} else if ([".png", ".jpg", ".jpeg", ".gif", ".svg"].includes(extname)) {
		baseDir = path.join("public", "images"); // Images are in public/images
	}
	// Construct the file path based on the request URL
	let filePath = path.join(
		__dirname, // Current directory of the script
		baseDir, // Base directory (public, public/css, or public/images)
		req.url === "/" ? "index.html" : req.url // Serve index.html for root, otherwise use the requested URL
		// normalize function ensures that the path is clean, consistent, and safe (Redundant Segments, duplicate/trailing slashes, etc)
	);

	// Determine the content type based on the file extension, default to HTML
	let contentType = mimeTypes[extname] || "text/html";

	// Check if the file exists and is accessible
	//fs.constants.F_OK is a flag used to check for the existence of a file or directory.
	fs.access(filePath, fs.constants.F_OK, (err) => {
		if (err) {
			// If the file is not found or inaccessible, return a 404 error
			res.writeHead(404, { "Content-Type": "text/html" });
			res.end("<h1>404 Not Found</h1>");
			return;
		}

		// If the file exists, read and serve it
		fs.readFile(filePath, (error, content) => {
			if (error) {
				// If there's an error reading the file, return a 500 error
				res.writeHead(500, { "Content-Type": "text/html" });
				res.end(`<h1>500 Server Error: ${error.code}</h1>`);
			} else {
				// If the file is read successfully, serve it with the appropriate content type
				res.writeHead(200, { "Content-Type": contentType });
				res.end(content, "utf-8");
			}
		});
	});
});

// Define the port to listen on (use environment variable or default to 3000)
const PORT = process.env.PORT || 3000;

// Start the server and listen on the specified port
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
