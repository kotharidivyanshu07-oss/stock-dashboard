const searchInput = document.querySelector("input");
const searchButton = document.querySelector("button");

const companyName = document.querySelector("#company");
const stockPrice = document.querySelector("#price");
const stockChange = document.querySelector("#change");

const stockData = {
    AAPL: {
        company: "Apple Inc.",
        price: "$200",
        change: "+2.5%"
    },

    MSFT: {
        company: "Microsoft Corporation",
        price: "$450",
        change: "+1.8%"
    },

    GOOGL: {
        company: "Alphabet Inc.",
        price: "$180",
        change: "-0.7%"
    }
};

searchButton.addEventListener("click", function () {

    const symbol = searchInput.value.toUpperCase();

    if (stockData[symbol]) {
        companyName.textContent = stockData[symbol].company;
        stockPrice.textContent = stockData[symbol].price;
        stockChange.textContent = stockData[symbol].change;
    } else {
        companyName.textContent = "Stock not found";
        stockPrice.textContent = "-";
        stockChange.textContent = "-";
    }
});