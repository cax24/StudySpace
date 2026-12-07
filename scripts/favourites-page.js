const favouritesContainer = document.getElementById("favouritesContainer");
const favouritesStatus = document.getElementById("favouritesStatus");

function renderFavourites() {
    const favouriteIds = getFavouriteIds();
    const favouriteSpaces = studySpaces.filter(space => favouriteIds.includes(space.id));
    favouritesContainer.replaceChildren();

    favouriteSpaces.forEach(space => {
        const card = document.createElement("article");
        card.className = "space-card";

        const header = document.createElement("div");
        header.className = "card-header";

        const details = document.createElement("div");
        const name = document.createElement("div");
        name.className = "space-name";
        name.textContent = space.name;

        const location = document.createElement("p");
        location.textContent = space.location;
        details.append(name, location);

        const availability = document.createElement("span");
        availability.className = `availability${space.availability === "Unavailable" ? " availability--unavailable" : ""}`;
        availability.textContent = space.availability;
        header.append(details, availability, createFavouriteButton(space));

        const tags = document.createElement("div");
        tags.className = "space-tags";
        [space.crowd, space.attendees, space.sound, space.light].forEach(value => {
            const tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = value;
            tags.append(tag);
        });

        card.append(header);
        if (space.image) {
            const image = document.createElement("img");
            image.src = space.image;
            image.alt = `Study space at ${space.location}`;
            image.className = "space-image";
            card.append(image);
        }
        card.append(tags);
        favouritesContainer.append(card);
    });

    favouritesStatus.textContent = favouriteSpaces.length
        ? `Showing ${favouriteSpaces.length} favourite study space${favouriteSpaces.length === 1 ? "" : "s"}.`
        : "You have not favourited any study spaces yet.";
}

window.addEventListener("favouriteschange", renderFavourites);
window.addEventListener("storage", renderFavourites);
renderFavourites();
