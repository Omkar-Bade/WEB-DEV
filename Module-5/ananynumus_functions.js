//  Ananynumus funtions functions are the functions without name.

// Google : An anonymous function in JavaScript is a function defined without a name, 
// typically assigned to a variable or passed as a callback. ⁠

// ex 1:
var add = function (a,b){
    console.log(`"Addition of ${a} and ${b} is : ${a+b}"`)
}

add(10, 20)

//ex 2
var sub = function (c, d){
    return c - d
}

let res = sub(20, 10)
console.log(`Substration of given numbers is ${res}`)