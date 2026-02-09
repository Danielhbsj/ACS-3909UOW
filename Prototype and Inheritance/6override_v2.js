//Listing 5-9. oo/6override.js
// ES6 version using class and extends
//const util = require("util");
// Base
class Base {
	constructor() {
		this.message = "message";
	}
	foo() {
		return this.message + " base foo";
	}
}

// Child
class Child extends Base {
	constructor() {
		super();
	}
	foo() {
		// Call base implementation + customize
		return super.foo(this) + " child foo";
	}
}

// Test:
var child = new Child();//child is instance of Child
console.log(child.foo()); // message base foo child foo
