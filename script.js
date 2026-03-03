const quotes = [
    "Push yourself, because no one else is going to do it for you.",
    "Success is not for the lazy.",
    "Dream it. Wish it. Do it.",
    "Stay consistent. Results will come.",
    "Small progress is still progress."
];

function generateQuote() {
    const quoteElement = document.getElementById("quote");

    quoteElement.classList.add("fade");

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElement.innerText = quotes[randomIndex];
        quoteElement.classList.remove("fade");
    }, 500);
}s