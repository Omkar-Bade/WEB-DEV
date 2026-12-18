console.log(a) // this will give output as undefined 
greet() // this will execute the body of the greet function and prints "Hello Omkar from Sunbeam"

mull(5, 2) // this will give output as undefined because the concept of hoisting 

let a = 'hi'

function greet(){
    console.log("Hello Omkar from Sunbeam ")
}

console.log(a) // this will print the value of variable a (ie. hi)
greet() // this will also execute the body of the function greet function and prints"Hello Omkar from Sunbeam "

// mainly to understand the concept of hoisiting do check the first 5 lines of code/ statements from  this js file and read the comments carefully 


//** Hoisting in JavaScript is a concept in which JavaScript moves the declarations of variables and functions to the top of their respective scope during the memory creation phase, before executing the code. */

let mul = function (b, c) {
    console.log("This is not a function for now, it is a expression because this function is stored inside the variable")
    console.log(b*c)
}


mull(5,2) // we can call this function from here but we cannot call this function above where it is defined to check this abserve line number 4 