// synco
// console.log("One");
// console.log("Two");
// console.log("Three");

// function hello() {
//     console.log("Hello");
// }
// setTimeout(hello, 2000) // timeout 2s = 2000ms
// console.log("One");
// console.log("Two");
// setTimeout(() => {
//     console.log("Hello");
// }, 4000);

// console.log("Three");
// console.log("Four");

// callBack

// function sum(a, b) {
//     console.log(a + b);
// }
// function calculater(a, b, sumCallback) {
//     sumCallback(a, b);
// }
// calculater(1, 34, sum); // Don't pass like this sum()
// // Or
// calculater(1, 34, (a, b) => {
//     console.log(a + b);
// });

// const hello = () => {
//     console.log("hello");
// }
// setTimeout(hello, 3000) // It takes callback and time in second

// // Callback Hell
// // nesting
// let age = 19;
// if (age >= 18) {
//     if (age >= 60) {
//         console.log("Senior");     // nested if else
//     } else {
//         console.log("Middle");
//     }
// } else {
//     console.log("Child");
// }

// // nested loops
// for (let i = 0; i < 5; i++) {
//     let str = "";
//     for (let j = 0; j < 5; j++) {
//         str = str + " " + j + " ";
//     }
//     console.log(i, str);
// }

// function getData(data) {
//     setTimeout(() => {
//         console.log("Data = ", data);
//     }, 2000);
// }
// Indovisual Delay

// function getData(data, getNextData) {
//     setTimeout(() => {
//         console.log("Data = ", data);
//         if (getNextData) {
//             getNextData();
//         }
//         // get
//     }, 2000);
// }

// callback hell which is nested
// getData(1, () => {
//     console.log("getting data2 ...");
//     getData(20, () => {
//         console.log("getting data3 ...");
//         getData(3, () => {
//             console.log("getting data4 ...");
//             getData(40, () => {
//                 console.log("getting data5 ...");
//                 getData(8);
//             });
//         });
//     });
// });
// Or//
// promise chain

// function getData(data) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Data = ", data);
//       resolve("Success");
//     }, 3000);
//   });
// }

// getData(1).then ((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//         console.log(res);
//     });
// });
//
// getData(1)
//   .then((res) => {
//     return getData(2);
//   })
//   .then((res) => {
//     console.log(res);
//   });

// let promise = new Promise((resolve, reject) => {
//     console.log("I am a promise");
//     // resolve(426042);
//     // reject(1245);
// });
// function getData(data, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data = ", data);
//             resolve("Success");
//             if (getNextData) {
//                 getNextData();
//             }
//             // get
//         }, 5000);
//     });
// }

// const getPromise = () => {
//     return new Promise(
//         (reoslve, reject) => {
//             console.log("I am a Promise");
//             reoslve("Success");
//             // reject("Error");
//         });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("Promise fullfilled", res);
// });
// let rpromise = getPromise();
// promise.catch((err) => {
//     console.log("Promise rejected", err);
// });

// Promise chain
// both will give out at same Time
// function asyncFunction1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data 1");
//             resolve("Success");
//         }, 6000);
//     });
// }
// function asyncFunction2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data 2");
//             resolve("Success");
//         }, 6000);
//     });
// }

// console.log("fetching data1..");
// let p1 = asyncFunction1();
// p1.then((res) => {
//     console.log(res);
// });

// console.log("fetching data2..");
// let p2 = asyncFunction2();
// p2.then((res) => {
//     console.log(res);
// });

// function asyncFunction1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data 1");
//             resolve("Success");
//             // reject("error"); resolve ke baad ye execute nahi hoga
//         }, 3000);
//     });
// }
// function asyncFunction2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data 2");
//             resolve("Success");
//         }, 3000);
//     });
// }
// console.log("feching the data 1....");
// let promise1 = asyncFunction1();
// promise1.then((res) => {
//     console.log("fetching data 2....");
//     let promise2 = asyncFunction2();
//     promise2.then((res) => {});
//     // console.log(res);
// });

// Or //

// console.log("feching the data 1....");
// asyncFunction1().then((res) => {
//     console.log("fetching data 2....");
//     asyncFunction2().then((res) => {});
//     // console.log(res);
// });

// first one work is complete then second work start for complition 
//async- await Coming role in the pictures 

// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Wether data");
//             resolve(200); // 200 for if call is success
//         }, 2000);
//     });
// }
// async function getWetherData() {
//     await api(); // 1st
//     await api(); // 2nd
// }

// function getData(data) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("Data = ", data);
//       resolve("Success");
//     }, 2000);
//   });
// }

//Async await
// async function getAllData() {
//     console.log("getting data1...");
//     await getData(1);
//     console.log("getting data2...");
//     await getData(2);
//     console.log("getting data3...");
//     await getData(3);
//     console.log("getting data4...");
//     await getData(4);
//     console.log("getting data5...");
//     await getData(5);
//     console.log("getting data6...");
//     await getData(6);
// } 


// IIFE : Immediately Invoked Function Expression 
// (function)(); // func without name

// (async function () {
//     console.log("getting data1...");
//     await getData(1);
//     console.log("getting data2...");
//     await getData(2);
//     console.log("getting data3...");
//     await getData(3);
//     console.log("getting data4...");
//     await getData(4);
//     console.log("getting data5...");
//     await getData(5);
//     console.log("getting data6...");
//     await getData(6);
// } ) ();
