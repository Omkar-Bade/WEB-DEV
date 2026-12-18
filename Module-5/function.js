// A Function in JS is simillar to the procedure - a set of instructions that performs a task or calculate a value, but 
// for a procedure qualify as a function, it should take some input and return an output where there is some obvious 
// relationship between input and output. 

// To use function use function you must define it somewhere in the scope from which you whish to call it 

// Syntax : 
// function <Function name>(){
//  statements
//}

//<Function name>() --> Invocking a function 

// example: 
 
function greet(){
    console.log()
}

greet()


//Parameters arguments : A function can be defined with a set of parameters that it will take parameters are genreally //
// the values that we the function to accept 

// *Imp* :  Arguments are the values that we pass to those parameters 
// ex:

function add(a, b){
    console.log(`"Addition of ${a} and ${b} is ${a+b}" `)
}

add(10, 20)