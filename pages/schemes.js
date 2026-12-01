let schemesData = [];

document.addEventListener("DOMContentLoaded", loadSchemes);

function loadSchemes() {

    fetch("http://127.0.0.1:5000/schemes")
        .then(res => res.json())
        .then(data => {
            schemesData = data;
            renderSchemes(schemesData);
        })
        .catch(() => {

            // ✅ STRICT FORMAT: name + description + link ONLY
            schemesData = [
                {
                    name: "PM Kisan Samman Nidhi",
                    description: "Provides ₹6000 yearly financial support to small farmers.",
                    link: "https://pmkisan.gov.in/"
                },
                {
                    name: "PM Fasal Bima Yojana",
                    description: "Crop insurance scheme to protect farmers from natural disasters.",
                    link: "https://pmfby.gov.in/"
                },
                {
                    name: "Kisan Credit Card (KCC)",
                    description: "Easy and low-interest credit facility for farmers.",
                    link: "https://www.nabard.org/content1.aspx?id=602&catid=23&mid=23"
                },
                {
                    name: "Soil Health Card Scheme",
                    description: "Provides soil testing and fertilizer recommendations.",
                    link: "https://soilhealth.dac.gov.in/"
                },
                {
                    name: "PM Krishi Sinchai Yojana",
                    description: "Improves irrigation facilities for better crop yield.",
                    link: "https://pmksy.gov.in/"
                },
                {
                    name: "e-NAM",
                    description: "National online trading platform for agricultural goods.",
                    link: "https://www.enam.gov.in/"
                },
                {
                    name: "Organic Farming Scheme (PKVY)",
                    description: "Promotes chemical-free organic farming practices.",
                    link: "https://pgsindia-ncof.gov.in/"
                },
                {
                    name: "Gramin Bhandaran Yojana",
                    description: "Provides subsidy for rural storage facilities.",
                    link: "https://dmi.gov.in/"
                },
                {
                    name: "PM Kisan Maandhan Yojana",
                    description: "Pension scheme for small and marginal farmers.",
                    link: "https://maandhan.in/"
                },
                {
                    name: "Agriculture Infrastructure Fund",
                    description: "Financial support for agri infrastructure development.",
                    link: "https://agriinfra.dac.gov.in/"
                }
            ];

            renderSchemes(schemesData);
        });
}

// ================= RENDER =================
function renderSchemes(data) {
    const container = document.getElementById("schemesContainer");

    container.innerHTML = "";

    data.forEach(scheme => {

        const card = document.createElement("div");
        card.className = "scheme-card";

        card.innerHTML = `
            <h3>${scheme.name}</h3>
            <p>${scheme.description}</p>
            <a href="${scheme.link}" target="_blank">Visit Official Website</a>
        `;

        container.appendChild(card);
    });
}

// ================= SEARCH =================
function filterSchemes() {
    const value = document.getElementById("searchInput").value.toLowerCase();

    const filtered = schemesData.filter(scheme =>
        scheme.name.toLowerCase().includes(value) ||
        scheme.description.toLowerCase().includes(value)
    );

    renderSchemes(filtered);
}