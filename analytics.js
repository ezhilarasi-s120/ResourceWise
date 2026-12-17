
const wasteItems = JSON.parse(
    localStorage.getItem("wasteItems")
) || [];

let totalWaste = 0;
let foodWaste = {};
let reasonWaste = {};

// Calculate waste analytics
wasteItems.forEach(function(waste) {
    const quantity = Number(waste.quantity) || 0;

    totalWaste += quantity;

    foodWaste[waste.foodName] =
        (foodWaste[waste.foodName] || 0) + quantity;

    reasonWaste[waste.reason] =
        (reasonWaste[waste.reason] || 0) + quantity;
});

// Display total food waste
document.getElementById("totalWaste").textContent =
    totalWaste.toFixed(2) + " kg";

// Find most wasted food
const foodNames = Object.keys(foodWaste);

const mostWastedFood = foodNames.sort(
    (a, b) => foodWaste[b] - foodWaste[a]
)[0];

document.getElementById("mostWasted").textContent =
    mostWastedFood || "-";

// Display total waste entries
document.getElementById("wasteEntries").textContent =
    wasteItems.length;

// Display waste history
const table = document.getElementById("wasteTable");

table.innerHTML = "";

wasteItems.forEach(function(waste) {
    const row = document.createElement("tr");

    const values = [
        waste.foodName,
        Number(waste.quantity).toFixed(2) + " kg",
        waste.reason,
        waste.date
    ];

    values.forEach(function(value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    table.appendChild(row);
});

console.log("Food Waste Analytics Loaded");
console.log("Total Waste:", totalWaste);
console.log("Food Analysis:", foodWaste);
console.log("Reason Analysis:", reasonWaste);
