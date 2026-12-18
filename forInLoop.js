// In Javascript, for in loop allows you to loop through the properties of an object.
// The statements of code found within the loop body will be executed once for each property of the object.

var colors = {
  primary: "Blue",
  secondary: "Red",
  tertiray: "White",
};

for (var color in colors) {
  console.log(color + " ->" + colors[color]);
}

// we can also use for in loop with arrays in javascript bacause arrays are also a objets in javascript
var colorsArray = ["Yello", "Green", "Orange", "Pink"];

for (var i in colorsArray) {
  console.log(i + " -> " + colorsArray[i]); // in for in loop we must need to use bracket notation to itetate the object
}

var person = {
  name: "Omakr",
  age: 20,
  address: "Ahilyanagar",
};

for (var j in person) {
  console.log(`j -> ${person[j]}`);
}
