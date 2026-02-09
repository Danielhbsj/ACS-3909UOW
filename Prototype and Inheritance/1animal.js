//Listing 5-1. oo/1animal.js
function Animal(name) {
	this.name = name;
}
Animal.prototype.walk = function (destination) {
	console.log(this.name, "is walking to", destination);
};
console.log("\n");
var animal = new Animal("elephant");// creating a child
animal.walk("melbourne"); // elephant is walking to melbourne

console.log("Animal.prototype is ", Animal.prototype);
console.log("animal.__proto__ is ", animal.__proto__);

console.log("\n");
console.log("*********************************************************\n");

//********************************************** */
//Listing 5-2. Building Up to Inheritance
// Bird Child class
function Bird(name) {
	Animal.call(this, name);
}
Bird.prototype.__proto__ = Animal.prototype;
Bird.prototype.fly = function (destination) {
	console.log(this.name, "is flying to", destination);
};

var bird = new Bird("sparrow");
bird.walk("sydney"); // sparrow is walking to sydney
bird.fly("melbourne"); // sparrow is flying to melbourne
console.log("\n");
console.log("Animal.prototype is ", Animal.prototype);
console.log("Bird.prototype is ", Bird.prototype);
console.log("Bird.prototype.__proto__ is ", Bird.prototype.__proto__);
console.log("bird.prototype is ", bird.prototype);
console.log("bird.__proto__ is ", bird.__proto__);
console.log("bird.__proto__.__proto__ is ", bird.__proto__.__proto__);
console.log("\n");
