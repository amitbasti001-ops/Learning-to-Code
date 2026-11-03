// let ModeBtn = document.querySelector("#ModeSwitch");
// let currMode = "Dark";

// ModeBtn.addEventListener("click", () => {
//     if(currMode === "light") {
//         currMode = "dark";
//         document.querySelector("body").style.backgroundColor = "black";
//     } else {
//         currMode = "light";
//         document.querySelector("body").style.backgroundColor = "white";
//     }
//     console.log(currMode);
// });


let ModeBtn = document.querySelector("#ModeSwitch");
let body = document.querySelector("body");
let currMode = "light"; // dark

ModeBtn.addEventListener("click", () => {
    if(currMode === "light") {
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
        currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});
// lekin isse ek hi baar dark bright mode kaam karega

