// const student = {
//     fullName : "Amit Kumar",
//     marks : 85,
//     printDetails : function() {
//         console.log(`Name: ${this.fullName}, Marks: ${this.marks}`);
//     },
//     printMarks : function() {
//         console.log("marks = ", this.fullName); // student.fullName
//     },

// }

// const employee = {
//     calcTax1() {
//         console.log("Tax rate is 10%"); // generally we use this in programming
//     },
//     // calcTax2 : function() {
//     //     console.log("Tax rate is 10%"); // both are correct
//     // },
// };
// const karnaArjun = {
//     salary : 50000,
// };
// karnaArjun.__proto__ = employee;

/* class me hum jab bhi do function likhate hai toh unhe , se seperate karne ki jarurat nahi hoti hai */

// class ToyotaCar {
//     constructor(brand , milage) {
//         console.log("Creating a new Object");
//         this.brand = brand;
//         this.milage = milage;
//     }
//     satrt() {
//         console.log("Start");
//     }
//     stop() {
//         console.log("Stop");
//     }
//     setBrand(brand) {
//         this.brand = brand; // generally we give both same name not a big deal
//     }
// }

// let fortuner = new ToyotaCar("Fortuner", 30);
// // fortuner.setBrand("Fortuner");
// console.log(fortuner);
// let buggati = new ToyotaCar("Buggati", 100);
// console.log(buggati);

// class Parent {
//     hello() {
//         console.log("hello");
//     }
// }

// class Child extends Parent {

// }
// let obj = new Child();

// class Person {
//      constructor() {
//       this.species = "Homo sapiens";
//      }
//     eat() {
//         console.log("Eat");
//     }

//     sleep() {
//         console.log("Sleep");
//     }
//     work() {
//         console.log("Do nothing");
//     }
// }

// class Engineer extends Person {
//     work() {
//         console.log("Solve problem, build something");
//     }
// }

// class Docter extends Person {
//     work() {
//         console.log("Treat patients");
//     }
// }
// let Amit = new Engineer();
// let AmitObj = new Docter();
// if child & parent have same method, child's, method will be used[method overriding]

// it is working

// class Person {
//     constructor(name) {
//       this.species = "Homo sapiens";
//       this.name = name;
//      }
//     eat() {
//         console.log("Eat");
//     }
// }

// class Engineer extends Person {
//     constructor(name) {
//         // console.log("Child constructor");
//         // super(); // to invoke parent class constructor
//         super(name);
//         // console.log("Exit from child object");
//     }
//     // super(eat);
//     work() {
//         super.eat();
//         console.log("Solve problem, build something");
//     }
// }

// let Engobj = new Engineer("Amit");

// print all thing without calling in the console

// class Person {
//     constructor(name) {
//         this.species = "Homo sapiens";
//         this.name = name;
//     }

//     eat() {
//         console.log("Eat");
//     }
// }

// class Engineer extends Person {
//     constructor(name) {
//         console.log("Child constructor");
//         super(name);
//         console.log("Exit from child object");
//     }

//     work() {
//         super.eat();
//         return "Solve problems, build something";
//     }
// }

// let Engobj = new Engineer("Amit");

// console.log(Engobj.work());

// Question 1 
// let Data = "Secret information";
// class User {
//     constructor(name, email) {
//         // console.log("Stu");
//         this.name = name;
//         this.email = email;
//     }
//     viewdata() {
//         console.log("Data = ", Data);
//     }
// }

// let Student1 = new User("Amit", "426042@student.nitandhra.ac.in");
// let Student2 = new User("Aman", "426041@student.nitandhra.ac.in");
// let Student3 = new User("Raju", "426043@student.nitandhra.ac.in");
// let Student4 = new User("Purus", "426046@student.nitandhra.ac.in");
// let Student5 = new User("Murli", "426047@student.nitandhra.ac.in");
// let Student6 = new User("Hassu", "426046@student.nitandhra.ac.in");


// let Data = "Secret information";
// class User {
//     constructor(name, email) {
//         // console.log("Stu");
//         this.name = name;
//         this.email = email;
//     }
//     viewdata() {
//         console.log("Data = ", Data);
//     }
// }
// class Admin extends User{
//     constructor(name, email) {
//         super(name, email); // jab bhi child ke ander constructor create karte hai toh hame super ko call karna padta hai
//     }
//     editData() {
//         Data = "Some new value";
//     }
// }
// let admin1 = new Admin("Admin", "Admin@admin.nitandhra.ac.in");


// Error handling
let a = 10;
let b = 13;
console.log(a+b);
console.log(a+b);
console.log(a+b);
try{
    console.log(a+c); //error
} catch(err) {
    console.log(err);
}
console.log(a+b*b);
console.log(a+b);
console.log(a+b)*b;
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b);
console.log(a+b);
console.log(a+b*b);
console.log(a+b);
console.log(a+b);
console.log(a+b);
console.log(a+b);
 