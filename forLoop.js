// loops are the control statements that we can use to control a flow of the program and to do some repeative tasks
var a = 'Hello world'

for(var i = 0; i<10; i++){
    console.log(a)
}

// you have a Array and have to square Each element of that array 

var num = [2,3,4,5,6,7,8,8];

var squaredArr = [] //Empty array

for(var i = 0; i<num.length; i++){
    squaredArr.push(num[i] * num[i])
}

console.log(squaredArr)