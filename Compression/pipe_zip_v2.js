const fs = require("fs");
const { createGzip } = require("zlib");
// Create streams
const input = fs.createReadStream("cool.txt");
const output = fs.createWriteStream("cool.txt.gz");
const gzip = createGzip();

// Pipe chain to compress the file
input.pipe(gzip).pipe(output);

// Handle errors for input and output streams
input.on("error", (err) => {
	console.error("Error reading input file:", err.message);
});

output.on("error", (err) => {
	console.error("Error writing output file:", err.message);
});

// Confirm successful compression
output.on("finish", () => {
	console.log("File compressed successfully to cool.txt.gz");
});
