// The for of statement creats a loop iterating  over iterable objects,
// including: built-in string, Array, array-like objects Nodelist and also map and set

// var scores = [60, 90, 80, 75]

// for(var score of scores){
//     score = score+5
//     console.log(score)
// }

// // Method -> entries()

// let colors = ['Red', 'White', 'Green']

// for(var [index, color] of colors.entries()){
//     console.log(index +' -> ' + color)
// }

// // string

// var str = "Scaler"

// for(var c of str){
//     console.log(c)
// }

var scores = [60,90,80,75]

for(var score of scores){
    score = score + 5
    console.log(score)
}