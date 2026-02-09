//Listing 5-9. oo/6override.js
// util function
const util = require("util");
// Base
function Base() {
	this.message = "message";
}
Base.prototype.foo = function () {
	return this.message + " base foo";
};
// Child
function Child() {
	Base.call(this);
}
util.inherits(Child, Base);
// Overide parent behaviour in child
Child.prototype.foo = function () {
	// Call base implementation + customize
	return Base.prototype.foo.call(this) + " child foo";
};
// Test:
var child = new Child();
console.log(child.foo()); // message base foo child foo
