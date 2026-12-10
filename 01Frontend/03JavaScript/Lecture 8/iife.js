// IIFE

// (function hello()
// {
//     console.log("Hello");
// }());


// (function hello()
// {
//     return ("Hello");
// }());



// javascript function ke andar hum kisi dusre function ko pass kar sakte hain
// callback function

// function greet()
// {
//     console.log("Hello ji");
// }

// function meet(a)
// {
//     console.log("Hello Meet");
//     a();
// }

// meet(greet);


// function greet()
// {
//     console.log("Hello ji");
// }

// function meet()
// {
//     console.log("Hello Meet");
//     greet();
// }

// meet();



function greet()
{
    console.log("Hello ji");
}

function morning()
{
    console.log("Godd morning Brother!");
}

function meet(callback)
{
    console.log("Hello Meet");

    callback();

    console.log("I am done");
}


// meet(greet);
meet(morning);

