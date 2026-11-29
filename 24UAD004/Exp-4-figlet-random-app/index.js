const figlet = require('figlet');  // figlet package is used to create ASCII art from text
const randomWords = require('random-words'); // random-words package is used to generate random words by require
const randomWord = randomWords.generate(); 
console.log(`\nRandom Word: ${randomWord}\n`);  // ${randomWord} : template literal interpolation is used to print the random word in the console
figlet(randomWord, function(err, data) {  // calling figlet give it 2 parameters, first is random word and 2nd is a function
    if (err) { 
        console.log('Error:', err); 
        return; 
    } 
        console.log(data); 
    }); 

 // ` this is backticks `   (``) --> used to put the values inside the string