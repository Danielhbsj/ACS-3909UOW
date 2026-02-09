const http = require('http');
const fs = require('fs');
const path = require('path');
var filepath = "";

//I could have written with functions but I just wanted to type each and understand
const server = http.createServer((req,res) => {
    if(req.url =='/'){
        filepath = path.join(__dirname,"/main.html");
        fs.readFile(filepath, 'utf8', (err,data) => {
            if(err){
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading file");
            }
            else{
                res.setHeader("Content-Type","text/html");
                res.end(data);
            }
        });
    }
    else if(req.url == '/contact'){
        filepath = path.join(__dirname, "/contact.html");
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading image file");
            } else {
                res.statusCode = 200;
                res.setHeader("Content-Type", "text/html"); // Set content type to image/jpeg
                res.end(data); // Serve the image data
            }
        });
    }
    else if (req.url === '/images/featured') {
        filepath = path.join(__dirname, "/featured.jpg");
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading image file");
            } else {
                res.statusCode = 200;
                res.setHeader("Content-Type", "image/jpeg"); // Set content type to image/jpeg
                res.end(data); // Serve the image data
            }
        });
    }
    else{
        filepath = path.join(__dirname, "/404.html");
        fs.readFile(filepath, (err, data) => {
            if (err) {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html");
                res.end("Error reading image file");
            } else {
                res.statusCode = 404;
                res.setHeader("Content-Type", "text/html"); // Set content type to image/jpeg
                res.end(data); // Serve the image data
            }
        });
    }
});

server.listen(3000, () => console.log("Server is running on port 3000."))
