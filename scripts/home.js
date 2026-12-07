const container = document.getElementById("spaceContainer");
const searchInput = document.getElementById("spaceSearch");
const searchStatus = document.getElementById("searchStatus");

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
            <div class="space-tags">
                <span class="tag">${space.crowd}</span>
                <span class="tag">${space.attendees}</span>
                <span class="tag">${space.sound}</span>
                <span class="tag">${space.light}</span>
            </div>
            
        `;

        card.querySelector(".card-header").append(createFavouriteButton(space));
        if (space.image) {
            const image = document.createElement("img");
            image.src = space.image;
            image.alt = `Study space at ${space.location}`;
            image.className = "space-image";
            card.insertBefore(image, card.querySelector(".space-tags"));
        }

        container.appendChild(card);
    });
}

displaySpaces();

searchInput.addEventListener("input", () => {
    displaySpaces(searchInput.value.trim());
});