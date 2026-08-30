const prices = {
    tomato: 40,
    onion: 45,
    carrot: 50,
    potato: 35
};


// Quantities

let quantities = {
    tomato: 0,
    onion: 0,
    carrot: 0,
    potato: 0
};


// Change quantity

function changeQuantity(vegetable, change) {

    quantities[vegetable] += change;

    if (quantities[vegetable] < 0) {
        quantities[vegetable] = 0;
    }

    document.getElementById(vegetable).innerText =
        quantities[vegetable];

    calculateTotal();
}


// Calculate total

function calculateTotal() {

    let total = 0;

    for (let vegetable in quantities) {

        total +=
            quantities[vegetable] *
            prices[vegetable];
    }

    document.getElementById("total").innerText =
        total;
}


// Place order

function placeOrder() {

    let totalItems = 0;

    for (let vegetable in quantities) {
        totalItems += quantities[vegetable];
    }

    if (totalItems === 0) {

        alert(
            "Please select at least one vegetable."
        );

        return;
    }

    alert(
        "✅ Group order placed successfully!\n\n" +
        "Your order has been added to the community demand."
    );
}


// Navigation

function goToOrder() {

    document
        .getElementById("order")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function goToAI() {

    document
        .getElementById("ai")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// Farmer demand

function acceptDemand() {

    alert(
        "✅ Demand accepted!\n\n" +
        "Farmer supply planning has been updated."
    );
}