const quote=[
            {text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde"},
            {text: "So many books, so little time." , author: "Frank Zappa"},
            {text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe." , author:"Albert Einstein"},
            {text: "A room without books is like a body without a soul." , author: "Marcus Tullius Cicero"},
            {text: "You only live once, but if you do it right, once is enough." , author: "Mae West"},
            {text: "Be the change that you wish to see in the world." , author: " Mahatma Gandhi"},
            {text: "In three words I can sum up everything I've learned about life: it goes on." , author: "Robert Frost"},
            {text: "If you tell the truth, you don't have to remember anything." , author: "Mark Twain"}
        ];

        function getRandomQuote(){
            const randomIndex = Math.floor(Math.random() * quote.length);
            const randomQuote =quote[randomIndex];
            document.getElementById("Quotes-text").innerHTML = `"${randomQuote.text}"`;
            document.getElementById("Quotes-author").innerHTML = `"${randomQuote.author}"`;
        }