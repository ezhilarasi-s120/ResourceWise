
let waterUsage = JSON.parse(localStorage.getItem("waterUsage")) || [];
let waterWaste = JSON.parse(localStorage.getItem("waterWaste")) || [];

function updateDashboard() {
    let totalUsage = waterUsage.reduce((sum, item) => sum + item.amount, 0);
    let totalWaste = waterWaste.reduce((sum, item) => sum + item.amount, 0);

    document.getElementById("totalUsage").textContent =
        totalUsage.toFixed(2) + " Litres";

    document.getElementById("totalWaste").textContent =
        totalWaste.toFixed(2) + " Litres";

    document.getElementById("usageCount").textContent = waterUsage.length;
    document.getElementById("wasteCount").textContent = waterWaste.length;

    document.getElementById("usageHistory").innerHTML =
        waterUsage.map(item => `
            <tr>
                <td>${item.amount} Litres</td>
                <td>${item.source}</td>
                <td>${item.date}</td>
            </tr>
        `).join("");

    document.getElementById("wasteHistory").innerHTML =
        waterWaste.map(item => `
            <tr>
                <td>${item.amount} Litres</td>
                <td>${item.reason}</td>
                <td>${item.date}</td>
            </tr>
        `).join("");
}

document.getElementById("usageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let amount = Number(document.getElementById("usageAmount").value);
    let source = document.getElementById("waterSource").value;

    waterUsage.push({
        amount: amount,
        source: source,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("waterUsage", JSON.stringify(waterUsage));

    alert("Water usage added successfully!");
    this.reset();
    updateDashboard();
});

document.getElementById("wasteForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let amount = Number(document.getElementById("wasteAmount").value);
    let reason = document.getElementById("wasteReason").value;

    waterWaste.push({
        amount: amount,
        reason: reason,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("waterWaste", JSON.stringify(waterWaste));

    alert("Water waste added successfully!");
    this.reset();
    updateDashboard();
});

updateDashboard();
