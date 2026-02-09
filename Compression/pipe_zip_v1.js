//Listing 5-37. streams/2pipe/2chain.js
var fs = require('fs');
var zip = require('zlib');

var inp = fs.createReadStream('cool.txt');
var out = fs.createWriteStream('cool.txt.gz');
//Pipe chain
inp.pipe(zip.createGzip()).pipe(out);// cool.txt | zip.createGzip() | cool.txt.gz

var out2 = process.stdout;
inp.pipe(out2);

