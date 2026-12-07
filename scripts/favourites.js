const FAVOURITES_STORAGE_KEY = "studyspace-favourites";

function getFavouriteIds() {
    const storedFavourites = localStorage.getItem(FAVOURITES_STORAGE_KEY);
    if (!storedFavourites) {
        return [];
    }

    const favouriteIds = JSON.parse(storedFavourites);
    if (!Array.isArray(favouriteIds) || !favouriteIds.every(id => typeof id === "string")) {
        throw new Error("Saved favourites have an invalid format.");
    }

    return favouriteIds;
}

function updateFavouriteButton(button) {
    const isFavourited = getFavouriteIds().includes(button.dataset.favouriteId);
    button.setAttribute("aria-pressed", String(isFavourited));
    button.setAttribute(
        "aria-label",
        `${isFavourited ? "Remove" : "Add"} ${studySpaces.find(space => space.id === button.dataset.favouriteId).name} ${isFavourited ? "from" : "to"} favourites`
    );
    button.textContent = isFavourited ? "♥" : "♡";
}

function refreshFavouriteButtons() {
    document.querySelectorAll("[data-favourite-id]").forEach(updateFavouriteButton);
}

function createFavouriteButton(space) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "favourite-button";
    button.dataset.favouriteId = space.id;

    button.addEventListener("click", () => {
        const favouriteIds = getFavouriteIds();
        const isFavourited = favouriteIds.includes(space.id);
        const updatedFavourites = isFavourited
            ? favouriteIds.filter(id => id !== space.id)
            : [...favouriteIds, space.id];

        localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(updatedFavourites));
        refreshFavouriteButtons();
        window.dispatchEvent(new Event("favouriteschange"));
    });

    updateFavouriteButton(button);
    return button;
}

window.addEventListener("storage", refreshFavouriteButtons);
