
let foodItems = JSON.parse(localStorage.getItem("foodItems")) || [];
let wasteItems = JSON.parse(localStorage.getItem("wasteItems")) || [];

const foodForm = document.getElementById("foodForm");
const wasteForm = document.getElementById("wasteForm");

function saveData() {
    localStorage.setItem("foodItems", JSON.stringify(foodItems));
    localStorage.setItem("wasteItems", JSON.stringify(wasteItems));
}

function getFoodStatus(expiryDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const expiry = new Date(expiryDate + "T00:00:00");
    const difference = Math.ceil(
        (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return "Expired";
    if (difference <= 3) return "Expiring Soon";
    return "Fresh";
}

// Add food item
foodForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("foodName").value.trim();
    const category = document.getElementById("foodCategory").value;
    const quantity = Number(document.getElementById("foodQuantity").value);
    const expiry = document.getElementById("expiryDate").value;

    if (!name || !category || !expiry || !Number.isFinite(quantity) || quantity <= 0) {
        alert("Please enter valid food details.");
        return;
    }

    foodItems.push({
        id: Date.now(),
        name,
        category,
        quantity,
        expiry
    });

    saveData();
    foodForm.reset();
    displayFoodItems();
});

// Display inventory
function displayFoodItems() {
    const foodList = document.getElementById("foodList");
    foodList.innerHTML = "";

    let totalQuantity = 0;
    let expiringCount = 0;

    foodItems.forEach(function(food) {
        const status = getFoodStatus(food.expiry);

        totalQuantity += food.quantity;

        if (status === "Expiring Soon") {
            expiringCount++;
        }

        let statusClass = "status-fresh";

        if (status === "Expiring Soon") {
            statusClass = "status-expiring";
        } else if (status === "Expired") {
            statusClass = "status-expired";
        }

        const row = document.createElement("tr");

        [food.name, food.category, food.quantity.toFixed(2), food.expiry]
            .forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const statusCell = document.createElement("td");
        statusCell.textContent = status;
        statusCell.className = statusClass;
        row.appendChild(statusCell);

        foodList.appendChild(row);
    });

    document.getElementById("totalItems").textContent = foodItems.length;
    document.getElementById("totalQuantity").textContent =
        totalQuantity.toFixed(2) + " kg";
    document.getElementById("expiringItems").textContent = expiringCount;

    updateWasteFoodOptions();
    displayWasteItems();
}

// Populate food dropdown
function updateWasteFoodOptions() {
    const dropdown = document.getElementById("wasteFood");
    const selectedValue = dropdown.value;

    dropdown.innerHTML = '<option value="">Select Food</option>';

    foodItems.forEach(function(food) {
        const option = document.createElement("option");
        option.value = food.id;
        option.textContent = food.name + " (" + food.quantity.toFixed(2) + " kg available)";
        dropdown.appendChild(option);
    });

    if (foodItems.some(food => String(food.id) === selectedValue)) {
        dropdown.value = selectedValue;
    }
}

// Submit waste entry
wasteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const foodId = Number(document.getElementById("wasteFood").value);
    const quantity = Number(document.getElementById("wasteQuantity").value);
    const reason = document.getElementById("wasteReason").value;
    const date = document.getElementById("wasteDate").value;

    const food = foodItems.find(item => item.id === foodId);

    if (!food || !Number.isFinite(quantity) || quantity <= 0 || !reason || !date) {
        alert("Please enter valid waste details.");
        return;
    }

    if (quantity > food.quantity) {
        alert("Waste quantity cannot exceed available food quantity.");
        return;
    }

    food.quantity = Number((food.quantity - quantity).toFixed(2));

    wasteItems.push({
        foodName: food.name,
        quantity,
        reason,
        date
    });

    saveData();
    wasteForm.reset();

    displayFoodItems();

    alert("Food waste recorded successfully!");
});

// Display waste history
function displayWasteItems() {
    const wasteList = document.getElementById("wasteList");
    wasteList.innerHTML = "";

    let totalWaste = 0;

    wasteItems.forEach(function(waste) {
        totalWaste += waste.quantity;

        const row = document.createElement("tr");

        [waste.foodName, waste.quantity.toFixed(2), waste.reason, waste.date]
            .forEach(function(value) {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        wasteList.appendChild(row);
    });

    document.getElementById("totalWaste").textContent =
        totalWaste.toFixed(2) + " kg";
}

// Initial display
displayFoodItems();

// Set today's date as default
document.getElementById("wasteDate").value =
    new Date().toISOString().split("T")[0];
