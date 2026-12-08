// localStorage
const EMAIL_KEY = "studyspace_email";
const FAVOURITES_KEY = "studyspace_favourites";


let searchText = "";            
let attendees = null;          
let selectedSounds = [];        
let selectedLights = [];        
let selectedAmenities = [];    
let showFavouritesOnly = false; 
let selectedSpaceIds = new Set();


const userEmail = document.getElementById("user-email");
const logoutButton = document.getElementById("logout-btn");
const toolbar = document.getElementById("toolbar");
const filtersButton = document.getElementById("filters-btn");
const favouritesButton = document.getElementById("favourites-btn");
const searchButton = document.getElementById("search-btn");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

const listView = document.getElementById("list-view");
const resultsBar = document.getElementById("results-bar");
const resultsCount = document.getElementById("results-count");
const resetButton = document.getElementById("reset-btn");
const spaceList = document.getElementById("space-list");
const emptyState = document.getElementById("empty-state");
const emptyMessage = document.getElementById("empty-message");
const emptyClearButton = document.getElementById("empty-clear-btn");
const compareBar = document.getElementById("compare-bar");
const compareCount = document.getElementById("compare-count");
const compareButton = document.getElementById("compare-btn");
const compareDialog = document.getElementById("compare-dialog");
const compareCloseButton = document.getElementById("compare-close-btn");
const compareTableHead = document.getElementById("compare-table-head");
const compareTableBody = document.getElementById("compare-table-body");

const filterView = document.getElementById("filter-view");
const filterBackButton = document.getElementById("filter-back-btn");
const filterForm = document.getElementById("filter-form");
const filterSearchInput = document.getElementById("filter-search");
const attendeesInput = document.getElementById("attendees-input");
const soundChips = document.querySelectorAll("#sound-chips .chip");
const lightChips = document.querySelectorAll("#light-chips .chip");
const amenitiesToggle = document.getElementById("amenities-toggle");
const amenitiesBox = document.getElementById("amenities-box");
const amenitiesSummary = document.getElementById("amenities-summary");
const amenitiesArrow = document.getElementById("amenities-arrow");
const clearFiltersButton = document.getElementById("clear-filters-btn");


const STAR_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true">' +
  '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>';


//favs saved in local storage 
function getFavourites() {
  const saved = localStorage.getItem(FAVOURITES_KEY);
  if (saved === null) {
    return []; 
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return []; 
  }
}


function toggleFavourite(spaceId) {
  const favourites = getFavourites();
  const position = favourites.indexOf(spaceId);

  if (position === -1) {
    favourites.push(spaceId);       
  } else {
    favourites.splice(position, 1); 
  }

  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
}

//Search and filter checks
function matchesSearch(space) {
  if (searchText === "") {
    return true; 
  }

  const allText = [
    space.name, space.type, space.building, space.location,
    space.activity,space.studyType, space.noise, space.light,
    getLightLabel(space.light), space.description,
    space.amenities.join(" ")
  ].join(" ").toLowerCase();

  const words = searchText.toLowerCase().split(" ");
  for (const word of words) {
    if (word !== "" && !allText.includes(word)) {
      return false; 
    }
  }
  return true;
}



function matchesFilters(space) {
  const studyType = space.studyType.toLowerCase(); 
  const noise = space.noise.toLowerCase();         
  const light = space.light.toLowerCase();         

  if (attendees !== null) {
    if (attendees === 1 && !studyType.startsWith("solo")) {
      return false;
    }
    if (attendees > 1 && !studyType.startsWith("group")) {
      return false;
    }
    if (attendees > space.capacity) {
      return false; 
    }
  }

  if (selectedSounds.length > 0 && !selectedSounds.includes(noise)) {
    return false;
  }

  if (selectedLights.length > 0) {
    let lightMatches = false;
    for (const choice of selectedLights) {
      if (light.startsWith(choice)) {   
        lightMatches = true;
      }
    }
    if (!lightMatches) {
      return false;
    }
  }

  for (const amenity of selectedAmenities) {
    if (!space.amenities.includes(amenity)) {
      return false;
    }
  }

  return true;
}


function hasFilters() {
  return attendees !== null ||
    selectedSounds.length > 0 ||
    selectedLights.length > 0 ||
    selectedAmenities.length > 0;
}


function getLightLabel(light) {
  if (light === "natural") return "natural light";
  if (light === "dim") return "dim light";
  return light;
}



function createCard(space, isFavourite) {
  const card = document.createElement("article");
  card.className = "card";

  //tags: solo/group, how busy, noise, lighting
  const tags = [space.activity,space.studyType, space.noise, getLightLabel(space.light)];
  let tagsHtml = "";
  for (const tag of tags) {
    tagsHtml += '<li class="tag">' + tag + "</li>";
  }

  // Bullet list of amenities for the expanded part
  let amenitiesHtml = "";
  for (const amenity of space.amenities) {
    amenitiesHtml += "<li>" + amenity + "</li>";
  }

  const availableText = space.available ? "available" : "unavailable";
  const tipHtml = space.tip ? '<p class="tip">Tip: ' + space.tip + "</p>" : "";

  //details hidden until the card is clicked
  card.innerHTML =
    '<div class="card-header">' +
      "<div>" +
        '<h2 class="card-title">' + space.name + "</h2>" +
        '<p class="card-subtitle">' + space.type + "</p>" +
      "</div>" +
            '<span class="tag ' + availableText + '">' + availableText + "</span>" +
    "</div>" +
    '<div class="card-body">' +
      '<div class="image-wrap">' +
        '<div class="image-box"><span>image</span>' +
        '<img src="' + space.image + '" alt="' + space.name + '"></div>' +
        '<button type="button" class="fav-btn" aria-label="Save ' + space.name + ' to favourites">' +
        STAR_SVG + "</button>" +
      "</div>" +
      '<ul class="tag-panel">' + tagsHtml + "</ul>" +
    "</div>" +
    '<div class="card-details" hidden>' +
      "<h3>About this space</h3><p>" + space.description + "</p>" +
      "<h3>Location</h3><p>" + space.building + " – " + space.location + "</p>" +
      "<h3>Study environment</h3><p>" + space.environment + "</p>" +
      "<h3>Opening hours</h3><p>" + space.hours + "</p>" +
      "<h3>Facilities and amenities</h3>" +
      '<ul class="amenity-list">' + amenitiesHtml + "</ul>" +
      tipHtml +
    "</div>" +
    '<div class="card-footer">' +
      '<label class="compare-option"><input type="checkbox" class="compare-checkbox" ' +
      'aria-label="Compare ' + space.name + '" data-space-id="' + space.id + '"' +
      (selectedSpaceIds.has(space.id) ? " checked" : "") +
      (selectedSpaceIds.size === 2 && !selectedSpaceIds.has(space.id) ? " disabled" : "") +
      '> Compare</label>' +
      '<button type="button" class="card-arrow" aria-expanded="false" ' +
      'aria-label="Show details for ' + space.name + '">&gt;</button>' +
    "</div>";

  const image = card.querySelector("img");
  const star = card.querySelector(".fav-btn");
  const compareOption = card.querySelector(".compare-option");
  const compareCheckbox = card.querySelector(".compare-checkbox");
  const details = card.querySelector(".card-details");
  const arrow = card.querySelector(".card-arrow");



 
  star.classList.toggle("is-fav", isFavourite);
  star.addEventListener("click", function (event) {
    event.stopPropagation(); 
    toggleFavourite(space.id);
    star.classList.toggle("is-fav"); 

    
    if (showFavouritesOnly) {
      showSpaces();
    }
  });

  compareOption.addEventListener("click", function (event) {
    event.stopPropagation();
  });
  compareCheckbox.addEventListener("click", function (event) {
    event.stopPropagation();
  });
  compareCheckbox.addEventListener("change", function () {
    if (compareCheckbox.checked) {
      selectedSpaceIds.add(space.id);
    } else {
      selectedSpaceIds.delete(space.id);
    }
    updateCompareControls();
  });

  
  card.addEventListener("click", function (event) {
    if (details.contains(event.target)) {
      return; 
    }
    const isOpen = !details.hidden;
    details.hidden = isOpen;                       
    card.classList.toggle("is-open", !isOpen);     
    arrow.setAttribute("aria-expanded", String(!isOpen));
  });

  return card;
}

//compare location

function updateCompareControls() {
  const selectedCount = selectedSpaceIds.size;
  compareBar.hidden = selectedCount !== 2;
  compareCount.textContent = selectedCount + " spaces selected";

  for (const checkbox of spaceList.querySelectorAll(".compare-checkbox")) {
    checkbox.disabled = selectedCount === 2 &&
      !selectedSpaceIds.has(checkbox.dataset.spaceId);
  }
}


function openCompareDialog() {
  const selectedSpaces = studySpaces.filter(function (space) {
    return selectedSpaceIds.has(space.id);
  });
  if (selectedSpaces.length !== 2) {
    return;
  }

  compareTableHead.textContent = "";
  compareTableBody.textContent = "";
  const headerRow = document.createElement("tr");
  const featureHeading = document.createElement("th");
  featureHeading.scope = "col";
  featureHeading.textContent = "Feature";
  headerRow.appendChild(featureHeading);
  for (const space of selectedSpaces) {
    const heading = document.createElement("th");
    heading.scope = "col";
    heading.textContent = space.name;
    headerRow.appendChild(heading);
  }
  compareTableHead.appendChild(headerRow);

  const features = [
    ["Type", function (space) { return space.studyType; }],
    ["Building", function (space) { return space.building; }],
    ["Location", function (space) { return space.location; }],
    ["Availability", function (space) { return space.available ? "Available" : "Unavailable"; }],
    ["Capacity", function (space) { return space.capacity + " people"; }],
    ["Activity", function (space) { return space.activity; }],
    ["Noise", function (space) { return space.noise; }],
    ["Lighting", function (space) { return getLightLabel(space.light); }],
    ["Opening hours", function (space) { return space.hours; }],
    ["Amenities", function (space) { return space.amenities.join(", "); }]
  ];

  for (const feature of features) {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = feature[0];
    row.appendChild(label);
    for (const space of selectedSpaces) {
      const cell = document.createElement("td");
      cell.textContent = feature[1](space);
      row.appendChild(cell);
    }
    compareTableBody.appendChild(row);
  }

  compareDialog.showModal();
}



// works out which spaces to show and draws them
function showSpaces() {
  const favourites = getFavourites();
  let count = 0;

  spaceList.innerHTML = ""; 

  for (const space of studySpaces) {
    const isFavourite = favourites.includes(space.id);

    const isMatch =
      matchesSearch(space) &&
      matchesFilters(space) &&
      (!showFavouritesOnly || isFavourite);

    if (isMatch) {
      spaceList.appendChild(createCard(space, isFavourite));
      count = count + 1;
    }
  }

  updateCompareControls();

  
  const isNarrowed = searchText !== "" || hasFilters() || showFavouritesOnly;
  resultsBar.hidden = !isNarrowed;
  resultsCount.textContent = count + (count === 1 ? " result found" : " results found");

  
  favouritesButton.classList.toggle("is-active", showFavouritesOnly);
  favouritesButton.setAttribute("aria-pressed", String(showFavouritesOnly));

  
  emptyState.hidden = count !== 0;
  if (showFavouritesOnly && favourites.length === 0) {
    emptyMessage.textContent = "You haven't saved any favourites yet. Tap the heart on a study space to save it.";
  } else {
    emptyMessage.textContent = "No study spaces match. Try different keywords or fewer filters.";
  }
}


function toggleSearchBar() {
  searchForm.hidden = !searchForm.hidden;
  if (!searchForm.hidden) {
    searchInput.focus();
  }
}


function handleSearchTyping() {
  searchText = searchInput.value.trim();
  showSpaces();
}

function openFilters() {
  filterSearchInput.value = searchText; 
  listView.hidden = true;
  toolbar.hidden = true;
  searchForm.hidden = true;
  filterView.hidden = false;
}

function closeFilters() {
  filterView.hidden = true;
  listView.hidden = false;
  toolbar.hidden = false;
  searchForm.hidden = searchText === ""; 
}

function toggleFavouritesView() {
  showFavouritesOnly = !showFavouritesOnly;
  showSpaces();
}




function toggleChip(chip) {
  const isOn = chip.getAttribute("aria-pressed") === "true";
  chip.setAttribute("aria-pressed", String(!isOn));
}


function getSelectedChips(chips) {
  const values = [];
  for (const chip of chips) {
    if (chip.getAttribute("aria-pressed") === "true") {
      values.push(chip.dataset.value);
    }
  }
  return values;
}


function getCheckedAmenities() {
  const values = [];
  const boxes = amenitiesBox.querySelectorAll("input");
  for (const box of boxes) {
    if (box.checked) {
      values.push(box.value);
    }
  }
  return values;
}


function updateAmenitiesSummary() {
  const count = getCheckedAmenities().length;
  amenitiesSummary.textContent = count === 0 ? "Select amenities" : count + " selected";
}

function toggleAmenitiesList() {
  amenitiesBox.hidden = !amenitiesBox.hidden;
  amenitiesToggle.setAttribute("aria-expanded", String(!amenitiesBox.hidden));
  amenitiesArrow.textContent = amenitiesBox.hidden ? "▼" : "▲";
}


function applyFilters(event) {
  event.preventDefault(); 

  const number = parseInt(attendeesInput.value, 10);
  attendees = isNaN(number) || number < 1 ? null : number;

  selectedSounds = getSelectedChips(soundChips);
  selectedLights = getSelectedChips(lightChips);
  selectedAmenities = getCheckedAmenities();

  searchText = filterSearchInput.value.trim();
  searchInput.value = searchText;

  closeFilters();
  showSpaces();
}


function clearAll() {
  searchText = "";
  attendees = null;
  selectedSounds = [];
  selectedLights = [];
  selectedAmenities = [];
  showFavouritesOnly = false;
  selectedSpaceIds.clear();

 
  searchInput.value = "";
  filterSearchInput.value = "";
  attendeesInput.value = "";
  for (const chip of soundChips) { chip.setAttribute("aria-pressed", "false"); }
  for (const chip of lightChips) { chip.setAttribute("aria-pressed", "false"); }
  for (const box of amenitiesBox.querySelectorAll("input")) { box.checked = false; }
  updateAmenitiesSummary();

  showSpaces();
}


function logout() {
  localStorage.removeItem(EMAIL_KEY); 
  window.location.href = "index.html";
}


function startApp() {
  userEmail.textContent = localStorage.getItem(EMAIL_KEY);

  logoutButton.addEventListener("click", logout);
  filtersButton.addEventListener("click", openFilters);
  favouritesButton.addEventListener("click", toggleFavouritesView);
  searchButton.addEventListener("click", toggleSearchBar);
  searchInput.addEventListener("input", handleSearchTyping);
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault(); 
  });

  filterBackButton.addEventListener("click", closeFilters);
  filterForm.addEventListener("submit", applyFilters);
  clearFiltersButton.addEventListener("click", clearAll);
  resetButton.addEventListener("click", clearAll);
  emptyClearButton.addEventListener("click", clearAll);

  
  for (const chip of soundChips) {
    chip.addEventListener("click", function () { toggleChip(chip); });
  }
  for (const chip of lightChips) {
    chip.addEventListener("click", function () { toggleChip(chip); });
  }

  amenitiesToggle.addEventListener("click", toggleAmenitiesList);
  amenitiesBox.addEventListener("change", updateAmenitiesSummary);
  compareButton.addEventListener("click", openCompareDialog);
  compareCloseButton.addEventListener("click", function () {
    compareDialog.close();
  });

  showSpaces(); 
}


if (localStorage.getItem(EMAIL_KEY) === null) {
  window.location.replace("index.html");
} else {
  startApp();
}