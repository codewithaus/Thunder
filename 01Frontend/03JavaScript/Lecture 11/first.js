// console.log("Haa Bhai Kaise ho");
// element.onclick = handle_Click;

// element ek object hai

// const element = document.getElementById("first");



// element.onclick = function(){
//     element.textContent = "Are bhai ki haal chaal";
//     element.style.backgroundColor = "red";
//     element.style.color = "white";
// };

// element.onclick = function handle_Click (){
//     element.textContent = "Le bhai mein aa gaya";
//     return 1;
// };



// select the element
const element = document.getElementById("first");

element.addEventListener("dblclick", () => {
    element.textContent = "I am best";
    element.style.backgroundColor = "yellow";
});;


