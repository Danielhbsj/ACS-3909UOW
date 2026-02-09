///An empty object (“empty cabinet”) can be created using one of two syntaxes
/*var user1 = new Object(); // "object constructor" syntax

var user = {};  // "object literal" syntax

// Literals and properties and methods
var user = {     // an object
    name: "Salah",  // by key "name" store value "John"
    age: 29,
    // GETTERS
    get getName(){
        return this.name;
    },
    // SETTERS
    set setName(_name){
        this.name = _name;
    },        // by key "age" store value 30
    
    // REGULAR METHOD
    descriptionMethod(){
        console.log(`My name is ${this.name}, and my age is ${this.age}`);//backticks
    }
  };

  let myName = user.getName;
  console.log(myName);
  user.setName= "Tarandeep";
  console.log(user.getName);

  user.descriptionMethod();
  */

/******************************************************************************* */
  // declaring a class
  /*
  class Person{
      constructor(name1, age1){
          this.name=name1;
          this.age= age1;
      }
      // getters
      get getName(){
        console.log(`The name is ${this.name}`);// backticks javascript
      }

      //setters
      set setName(fullName){
        const parts = fullName.split(' ');
        this.name = parts[0];
      } 
    
      //Methods
      multGradesBy2(grades){ 
        return grades.map(n => n * 2);
         let newOne = grades.map(function(n){
            return n *2;
        });
        return newOne; 

     }

  }


  var pers1 = new Person("Salah", 29);
  var pers2 = new Person("Tarandeep", 21);

  console.log(pers1);
  console.log(pers2);



  pers1.getName;
  pers1.setName = "Tarandeep Shen";
  pers1.getName;
 

  var newGrade = pers1.multGradesBy2([1, 2, 3, 4, 5, 6]);
 console.log(`The new Grades is ${newGrade}`);

 */

 /******************************************************************************* */
// static method 
// it is a helper method and does not require an instance/object t
// define at the level of the class (i.e., a class-based method)
/*
class Person{
    constructor(_name, _age){
        this.name=_name;
        this.age= _age;
    }

    static equals(inst1, inst2){
         let flag = ((inst1.name === inst2.name) && (inst1.age === inst2.age)) ? true : false;
         return flag;
    }
}

let pers1 = new Person("Salah", 29);
let pers2 = new Person("Salah", 29);

let eql = Person.equals(pers1, pers2);
console.log("eql =", eql);
*/

/******************************************************************************* */
// extends and inheritance
// extnds keyword is used to acheive the concept of inhiertance in javascript
// It allows the new child class to inherit the properties and behaviour of the parent class
/*
class Person{ // parent class // generic
    constructor(_name, _age){
        this.name=_name;
        this.age= _age;
    }

    describe(){
        console.log(`My name is ${this.name}, and my age is ${this.age} years old`);
    }
}


class Employee extends Person { // child extend parent
    constructor(_name, _age, _empID){
        super(_name, _age);// call the constructor of the parent class

        //customize for student
        this.emp_ID = _empID;
    }

    isEvenEmpID(){
        return (this.emp_ID % 2) ===0;
    }
}

let person1 = new Person("Salah", 29);

let employee1 = new Employee("John", 54, 78458);

console.log(person1);

console.log(employee1);

person1.describe();
employee1.describe();

console.log(employee1.isEvenEmpID());
*/
//console.log(person1.isEvenEmpID());// gives error person1 is NOT an employee


/******************************************************************************* */

// Polymorphism
// is the act of redefining/overriding a method in the child that exists in the parent class

class Person{ // parent class // generic
    constructor(_name, _age){
        this.name=_name;
        this.age= _age;
    }

    describe(){
        console.log(`My name is ${this.name}, and my age is ${this.age} years old`);
    }
}

class Employee extends Person {
    constructor(_name, _age, _empID){
        super(_name, _age);// call the constructor of the parent class

        //customize for student
        this.emp_ID = _empID;
    }

    describe(){
        console.log(`My name is ${this.name}, and my age is ${this.age} years old and my Employee ID is ${this.emp_ID}`);
    }
}

let person2= new Person("Salah", 29);
let employee2 = new Employee("Jina", 23, 5879);

person2.describe();
employee2.describe();

