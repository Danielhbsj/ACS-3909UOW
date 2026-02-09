const http = require('http');
const fs = require('fs');
const path = require('path');
const { createGzip } = require('zlib'); // Import zlib to create Gzip compression

const server = http.createServer((req, res) => {
    let filepath = "";

    // Function to serve the files with Gzip compression
    const serveFileWithGzip = (filepath, contentType) => {
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading file");uu
            } else {
                // Set proper content type for the response
                res.setHeader("Content-Type", contentType);

                // Gzip compression
                const gzip = createGzip();
                res.setHeader('Content-Encoding', 'gzip'); // Indicate the content is compressed

                // Pipe the file content through the Gzip stream and to the response
                gzip.pipe(res);
                gzip.end(data);  // Write data and end the gzip stream
            }
        });
    };

    // Serve main page
    if (req.url == '/') {
        filepath = path.join(path.dirname(__dirname), "Q1/main.html");
        serveFileWithGzip(filepath, "text/html");
    }
    // Serve contact page
    else if (req.url == '/contact') {
        filepath = path.join(path.dirname(__dirname), "Q1/contact.html");
        serveFileWithGzip(filepath, "text/html");
    }
    // Serve featured image
    else if (req.url === '/images/featured') {
        filepath = path.join(path.dirname(__dirname), "Q1/featured.jpg");
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading image file");
            } else {
                res.statusCode = 200;
                res.setHeader("Content-Type", "image/jpeg");
                const gzip = createGzip();
                res.setHeader('Content-Encoding', 'gzip');
                gzip.pipe(res);
                gzip.end(data);  // Write and end the gzip compression for image data
            }
        });
    }
    // Serve 404 page for unmatched routes
    else {
        filepath = path.join(path.dirname(__dirname), "Q1/404.html");
        serveFileWithGzip(filepath, "text/html");
    }
});

// Start the server
server.listen(3000, () => console.log("Server is running on port 3000."));