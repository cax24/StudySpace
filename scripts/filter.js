const filterForm = document.getElementById("spaceFilters");
const filterStatus = document.getElementById("filterStatus");
const filterResults = document.getElementById("filterResults");

function showFilteredSpaces() {
    const formData = new FormData(filterForm);
    const selectedSounds = formData.getAll("sound");
    const selectedLighting = formData.get("lighting");
    const selectedAmenities = formData.getAll("amenities");

    const matchingSpaces = studySpaces.filter(space => {
        const soundMatches = selectedSounds.length === 0 || selectedSounds.includes(space.sound);
        const lightingMatches = !selectedLighting || space.light === selectedLighting;
        const amenitiesMatch = selectedAmenities.every(amenity => space.amenities.includes(amenity));

        return soundMatches && lightingMatches && amenitiesMatch;
    });

    filterResults.replaceChildren();

    matchingSpaces.forEach(space => {
        const card = document.createElement("article");
        card.className = "filter-result";

        const name = document.createElement("h3");
        name.textContent = space.name;

        const location = document.createElement("p");
        location.textContent = space.location;

        const details = document.createElement("p");
        details.textContent = `Sound: ${space.sound} | Lighting: ${space.light}`;

        const amenities = document.createElement("p");
        amenities.textContent = `Amenities: ${space.amenities.join(", ")}`;

        card.append(name, location, details, amenities, createFavouriteButton(space));
        filterResults.append(card);
    });

    filterStatus.textContent = matchingSpaces.length
        ? `${matchingSpaces.length} matching location${matchingSpaces.length === 1 ? "" : "s"}.`
        : "No locations match those filters.";
}

filterForm.addEventListener("submit", event => {
    event.preventDefault();
    showFilteredSpaces();
});

filterForm.addEventListener("reset", () => {
    requestAnimationFrame(showFilteredSpaces);
});

showFilteredSpaces();
