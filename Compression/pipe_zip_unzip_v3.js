const fs = require("fs");
const { createGzip, createGunzip } = require("zlib");

// Compress the file
const compressFile = () => {
	// Create streams for compression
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
		console.error("Error writing compressed file:", err.message);
	});

	// Confirm successful compression
	output.on("finish", () => {
		console.log("File compressed successfully to cool.txt.gz");
		decompressFile(); // Automatically decompress after compression
	});
};

// Decompress the file
const decompressFile = () => {
	// Create streams for decompression
	const compressedInput = fs.createReadStream("cool.txt.gz");
	const decompressedOutput = fs.createWriteStream("cool_decompressed.txt");
	const gunzip = createGunzip();

	// Pipe chain to decompress the file
	compressedInput.pipe(gunzip).pipe(decompressedOutput);

	// Handle errors for input and output streams
	compressedInput.on("error", (err) => {
		console.error("Error reading compressed file:", err.message);
	});

	decompressedOutput.on("error", (err) => {
		console.error("Error writing decompressed file:", err.message);
	});

	// Confirm successful decompression
	decompressedOutput.on("finish", () => {
		console.log("File decompressed successfully to cool_decompressed.txt");
	});
};

// Start the compression process
compressFile();
