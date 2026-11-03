let div = document.querySelector("div");
// div.onmouseover = (e) => {
// console.log('Your mouse is entered in blue region')
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX,e.clientY);

// }
// div.onmouseleave = () => {
//     console.log('Your mouse is leaved in blue region')
// }
// proirity of Js is more than in line Js
// if you defind multiple format then last one will be execute on your screen
// addEventListener se hum Element per ek se  jyada kaam kar sakte hain
// div.addEventListener("click", (e) => {
//   console.log("button was 1 clicked");
//   console.log(e);
//   console.log(e.type);
//   console.log(e.target);
//   console.log(e.clientX, e.clientY);
// });
// const handler2 =  () => {
//   console.log("button was 2 clicked");
// };

// div.addEventListener("click",handler2);
// div.addEventListener("click", () => {
//   console.log("button was 3 clicked");
// });
// div.addEventListener("click", () => {
//   console.log("button was 4 clicked");
// });

// div.removeEventListener("click",handler2);
// the callback reference should be same to remove matlab kisi bhi variable me store kar do toh vo ek hi memory use karega

// myButton.addEventListener("click", () => {
//   console.log("button was clicked handler 1");
 
// });
// myButton.addEventListener("click", () => {
//   console.log("button 2  was clicked handler 2");
// });
// const handler3 = () => {
//   console.log("button 2  was clicked handler 3");
// };
// myButton.addEventListener("click", handler3);
// myButton.removeEventListener("click", handler3);
// myButton.addEventListener("click", () => {
//   console.log("button 2  was clicked handler 3");
// });
// myButton.removeEventListener("click", () => {
//   console.log("button 2  was clicked handler 3");
// }); 
// but not remove because the memory allocation(address) was different for both 
// myButton.addEventListener("click", () => {
//   console.log("button 2  was clicked handler 4");
// });

