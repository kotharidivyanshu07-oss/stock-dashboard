const searchInput = document.querySelector("input");
const searchButton = document.querySelector("button");

searchButton.addEventListener("click", function () {
    const symbol = searchInput.value;

    alert("You searched for: " + symbol);
});