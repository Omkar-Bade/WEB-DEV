// Do while loop executes at least once at the very first time irrespective of 
// the condition is true or false 

var i = 1
var n = 9

do{
    console.log(i)
    i++
}while(i<=n)

// Special case in do while loop 
let a = 11 
let b = 10

do{
    console.log(a)// This will definitely print 11 irrespective the condition is false 
}while(a<=b)