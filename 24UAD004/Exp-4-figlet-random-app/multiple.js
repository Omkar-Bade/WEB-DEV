const figlet = require('figlet');
const randomWords = require('random-words');
const chalk = require('chalk');
const wordCount = 3;
const randomWordList = randomWords.generate(wordCount);
console.log(chalk.blue(`\n Random Words: ${randomWordList.join(', ')}\n`));
randomWordList.forEach((word, index) => {
console.log(chalk.yellow(`\n--- Word ${index + 1}: ${word} ---\n`));
console.log(figlet.textSync(word, { font: 'Standard' }));
});
console.log(chalk.cyan(`\n All ${wordCount} words generated!`));