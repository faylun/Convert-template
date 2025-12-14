const USD = 5.42;
const EUR = 6.37;
const GBP = 7.25;


const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Manipuling the input value
amount.addEventListener("input", () => {
    const regexCharacter = /\D+/g;
    
    amount.value = amount.value.replace(regexCharacter, "");
});

// capturing the submit form event
form.onsubmit = (event) => {
    event.preventDefault();

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "US$");
            break;
        case "EUR":
            convertCurrency(amount.value, EUR, "€");
            break;
        case "GBP":
            convertCurrency(amount.value, GBP, "£");
            break;
        default:
            break;
    }
}

function convertCurrency(amount, price, symbol) {
    try {
        // updating the description and result elements
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

        // validating the amount value
        if (isNaN(amount) || amount === "" || amount <= 0) {
            alert("Invalid amount value");
        }

        // formarting the result value
        result.textContent = `${formatCurrencyBRL(amount * price).replace("R$", "")} Reais`;

        // apply the class to show the result
        footer.classList.add("show-result");

    } catch (error) {
        console.error(error);
        // apply the class to hide the result
        footer.classList.remove("show-result");
        console.log("An error occurred while converting the currency.");
    }
}

// Format to BRL currency
function formatCurrencyBRL(value) {
    // Convert to Number and format to BRL currency
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })
}