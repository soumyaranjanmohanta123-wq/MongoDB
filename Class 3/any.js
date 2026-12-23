console.log("Hey broooo");

let a=10;

// global declation
// if we use the let keyword on global declaration we can use that declation anywhere
console.log(a)
{
    // this is block scope
    console.log("This is block");
    console.log(a)
}

function square(n)
{
    console.log("this is block")
    console.log(n**2)
    // return n ** 2
}

console.log(square(a));