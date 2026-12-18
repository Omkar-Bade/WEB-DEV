// arrays progvides you an ordered collectgioon of data

var arr =[12, 'Ferrari', true, 12.4]

console.log(arr)

//accessing the elements of array 

var a = arr[1]
console.log(a)
console.log(arr[3])

//Rrplacing the values of array
arr[1] = 'Bently'
console.log[arr]
console.log('The length of array is :', arr.length)

//Array Methos (inbuilt methods)

var arr2 = [12,14,56,57]
 
//Pop method
var c = arr2.pop() // retrives last element of the array (ie. 57)
console.log('poped element is :', c)
console.log('Array 2 after removing a top element :',arr2)

//Push method
arr2.push(100) // Adds the new element at the end of the array 
console.log('Array 2 after pushing the new element',arr2)

// Shift Method ) Opposite of Pop method) => it removes the first element of the array 
var d = arr2.shift()
console.log('Shifted element:',d)
console.log('Array 2 after shifty method :', arr2)

//Unshift Method(Opposite of push method) => Adds the value at the first position of the array

arr2.unshift(102)
console.log('Unshifted array:', arr2)