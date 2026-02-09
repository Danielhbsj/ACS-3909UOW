var user = {};  // "object literal" syntax

// Literals and properties
var user = {     // an object
    name: "Salah",  // by key "name" store value "John"
    age: 29,
    get getName(){
        console.log(`The name is ${this.name}`);
    },
    set setName(_name){
        this.name = _name;
    }        // by key "age" store value 30
  };

  user.getName;
  user.setName= "Tarandeep";
  user.getName;

  // declaring a class
  class person1{
      constructor(_name, _age){
          this.name=_name;
          this.age= _age;
      }
      get getName(){
        console.log(`The name is ${this.name}`);// backticks javascript
    }
    set setName(fullName){
        const parts = fullName.split(' ');
        this.name = parts[0];
    } 
    

  }
  function setGrades(grades){
    return grades.map(n => n * 2);
}



  var pers1 = new person1("Salah", 29);
  pers1.getName;
  pers1.setName = "Salah Shen";
  pers1.getName;

  pers1.getGrades