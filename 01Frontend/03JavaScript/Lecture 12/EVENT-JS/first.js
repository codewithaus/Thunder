
// const child1 = document.getElementById('child1');
// const child2 = document.getElementById('child2');
// const child3 = document.getElementById('child3');
// const child4 = document.getElementById('child4');

// child1.addEventListener('click',() => {
//     child1.textContent = "I am clicked";
//     child1.style.fontSize = "35px";
// });

// child2.addEventListener('click',() => {
//     child2.textContent = "I am clicked";
//     child2.style.fontSize = "35px";
// });

// child3.addEventListener('click',() => {
//     child3.textContent = "I am clicked";
//     child3.style.fontSize = "35px";
// });

// child4.addEventListener('click',() => {
//     child4.textContent = "I am clicked";
//     child4.style.fontSize = "35px";
// });

// const parent = document.getElementById('parent');
// parent.addEventListener('click', (e) => {
//     e.target.textContent = "I am clicked";
// });


// 3 event listened

// const grandParent = document.getElementById('grandParent');
// const Parent = document.getElementById('Parent');
// const Child = document.getElementById('child');

// grandParent.addEventListener('click',() => {
//     console.log("grandParent is Clicked");
// },true);

// Parent.addEventListener('click',() => {
//     console.log("Parent is Clicked");
// });

// Child.addEventListener('click',() => {
//     console.log("child is Clicked");
// });


// Event Bubbling/Bubbling Phase and Capture Phase

const Button = document.querySelector('button');

function handle(){
    Button.textContent = "Ouuch!";
    Button.removeEventListener('click',handle);
    console.log("hello");
} 

Button.addEventListener('click', handle);

// event listener remover