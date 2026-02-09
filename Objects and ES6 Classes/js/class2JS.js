
class A{
    constructor(name1, age1){
        this.name=name1;
        this.age= age1;    
    }
}

class B{
    constructor(name1, age1){
        this.name=name1;
        this.age= age1;       }
}

var instB = new B("Salah", 29);

let instZ = {};// object literal

for(var key in instB){
    instZ[key] = instB[key];// copy the content
}


instZ.name = "Yasmin";// will only affect instZ object

console.log(instB);
console.log(instZ);


var instA = new A("Salah", 29);

var instX = new A("Salah", 29); 

console.log(instX);
console.log(instA);

console.log(instA===instX);//false because both instX and instA refering to different objects in memory



