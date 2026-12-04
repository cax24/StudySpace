const container = document.getElementById("spaceContainer");
const searchInput = document.getElementById("spaceSearch");
const searchStatus = document.getElementById("searchStatus");

const studySpaces = [
    {
        name: "HeadSpace Room",
        location: "Library Floor 1",
        availability: "Available",
        attendees: "Solo",
        crowd: "Not too busy",
        sound: "Quiet",
        light: "Natural light",
        amenities: ["Table", "Plugs"],
        image: "../assets/library.jpg"
    },
    {
        name: "Café UG",
        location: "Cafeteria",
        availability: "Unavailable",
        attendees: "Group",
        crowd: "Busy",
        sound: "Loud",
        light: "Bright",
        amenities: ["Table"],
        image: "../assets/cafe.jpg"
    },
    {
        name: "Library Group Study Room",
        location: "Library Floor 2",
        availability: "Available",
        attendees: "Group",
        crowd: "Moderately busy",
        sound: "Silent",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        name: "CMP Common Room",
        location: "CMP Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Bright",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        name: "Postgraduate Café",
        location: "Postgraduate Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Dim",
        amenities: ["Table", "Plugs"],
        image: ""
    },
    {
        name: "Undergraduate Study Area",
        location: "Undergraduate Building",
        availability: "Available",
        attendees: "Solo",
        crowd: "Not too busy",
        sound: "Quiet",
        light: "Natural light",
        amenities: ["Table", "Plugs"],
        image: ""
    },
    {
        name: "TPSC 0.02 POD A",
        location: "TPSC Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    },
    {
        name: "TPSC 0.02 POD B",
        location: "TPSC Building",
        availability: "Available",
        attendees: "Group",
        crowd: "Not too busy",
        sound: "Moderate",
        light: "Natural light",
        amenities: ["Presenting board", "Table", "Plugs"],
        image: ""
    }
];

function displaySpaces(searchPattern = "") {
    container.innerHTML = "";

    let matchingSpaces = studySpaces;
    if (searchPattern) {
        let locationRegex;
        try {
            locationRegex = new RegExp(searchPattern, "i");
        } catch {
            searchInput.setAttribute("aria-invalid", "true");
            searchStatus.textContent = "Invalid regular expression. Check your search pattern.";
            return;
        }

        matchingSpaces = studySpaces.filter(space => locationRegex.test(space.location));
    }

    searchInput.removeAttribute("aria-invalid");
    searchStatus.textContent = searchPattern
        ? `${matchingSpaces.length} study spaces match that location.`
        : `Showing all ${matchingSpaces.length} study spaces.`;

    matchingSpaces.forEach(space => {
        const card = document.createElement("div");

        card.classList.add("space-card");

        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="space-name">${space.name}</div>
                    <p>${space.location}</p>
                </div>

                <span class="availability ${space.availability === "Unavailable" ? "availability--unavailable" : ""}">
                    ${space.availability}
                </span>
            </div>

            <img src="${space.image}" class="space-image">

            <div class="space-tags">
                <span class="tag">${space.crowd}</span>
                <span class="tag">${space.attendees}</span>
                <span class="tag">${space.sound}</span>
                <span class="tag">${space.light}</span>
            </div>
            
        `;

        container.appendChild(card);
    });
}

displaySpaces();

searchInput.addEventListener("input", () => {
    displaySpaces(searchInput.value.trim());
});