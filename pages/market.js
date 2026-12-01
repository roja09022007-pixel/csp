let allFarmers = [];

document.addEventListener("DOMContentLoaded", loadFarmers);

function loadFarmers() {

    fetch("http://127.0.0.1:5000/market/products")
        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }

            return response.json();
        })
        .then(data => {

            allFarmers = data;

            document.getElementById("statusMessage").innerText =
                `${data.length} Products Found`;

            displayFarmers(data);
        })
        .catch(error => {

            console.error(error);

            document.getElementById("statusMessage").innerText =
                "Failed to load farmer data";
        });
}

function displayFarmers(farmers) {

    const container =
        document.getElementById("farmersContainer");

    container.innerHTML = "";

    if (farmers.length === 0) {

        container.innerHTML =
            "<h3>No products available</h3>";

        return;
    }

    farmers.forEach(farmer => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h2>${farmer.crop_name}</h2>

            <p><strong>Quantity:</strong>
            ${farmer.quantity} Kg</p>

            <p class="price">
            ₹${farmer.price} / Kg
            </p>

            <p><strong>Location:</strong>
            ${farmer.location}</p>

            <p><strong>Phone:</strong>
            ${farmer.farmer_phone}</p>
        `;

        container.appendChild(card);
    });
}

function filterFarmers() {

    const search =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = allFarmers.filter(farmer =>

        farmer.crop_name.toLowerCase().includes(search) ||

        farmer.location.toLowerCase().includes(search)
    );

    displayFarmers(filtered);
}