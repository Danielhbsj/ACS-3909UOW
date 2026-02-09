//Every object in JavaScript has an internal link to another object
//called the prototype.
const one = require('http');

const server = one.createServer((req,res) => {
    console.log(req.url);
});

server.listen(3000);