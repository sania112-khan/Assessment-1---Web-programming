// Petrol Calculator JavaScript

// Function that calculates total petrol cost
function calculateTotal(){

    // Get the petrol price per liter from input field
    let price = document.getElementById("price").value;

    // Get the liters purchased from input field
    let liters = document.getElementById("liters").value;

    // Calculate total cost
    let total = price * liters;

    // Display the result with two decimal places
    document.getElementById("result").innerText =
    "Total Cost: " + total.toFixed(2);

}