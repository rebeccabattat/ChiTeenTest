// app.js: what the page DOES.
// It takes the list of places from data.js and turns each one into a card.

// ---------- 1. Find the parts of the page we need ----------
// Each one is looked up by its id="..." in index.html.
const cardList = document.getElementById("cards-list");
const placeSearch = document.getElementById("place-search");
const categoryFilter = document.getElementById("category-filter");
const neighborhoodFilter = document.getElementById("neighborhood-filter");
const sortOrder = document.getElementById("sort-order");
const resultCount = document.getElementById("result-count");
const themeToggle = document.getElementById("theme-toggle");

const themeKey = "chi-teen-guide-theme";

function loadDarkMode() {
  try {
    return localStorage.getItem(themeKey) === "dark";
  } catch {
    return false;
  }
}

function setDarkMode(isDark) {
  document.documentElement.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", isDark);
}

themeToggle.addEventListener("click", function () {
  const isDark = !document.documentElement.classList.contains("dark-mode");
  setDarkMode(isDark);

  try {
    localStorage.setItem(themeKey, isDark ? "dark" : "light");
  } catch {
    // The toggle still works on this page if the browser blocks storage.
  }
});

const favoritesKey = "chi-teen-guide-favorites";
const favoritePlaces = loadFavorites();

// The browser saves favorite place names between visits.
function loadFavorites() {
  try {
    const savedNames = JSON.parse(localStorage.getItem(favoritesKey));
    return new Set(Array.isArray(savedNames) ? savedNames : []);
  } catch {
    return new Set();
  }
}

function toggleFavorite(placeName) {
  if (favoritePlaces.has(placeName)) {
    favoritePlaces.delete(placeName);
  } else {
    favoritePlaces.add(placeName);
  }

  try {
    localStorage.setItem(favoritesKey, JSON.stringify([...favoritePlaces]));
  } catch {
    // Favorites still work on this page if the browser blocks storage.
  }
}

function updateFavoriteButton(button, placeName) {
  const isFavorite = favoritePlaces.has(placeName);
  button.textContent = isFavorite ? "❤️" : "♡";
  button.setAttribute("aria-pressed", isFavorite);
}

// ---------- 2. Build one card ----------
// Takes ONE place and returns the HTML for its card.
function createCard(place) {
  const isFree = place.cost === "Free";
  return `
    <article class="card">
      <div class="card-top">
        <span class="tag">${place.category}</span>
        <button class="favorite-button" type="button"></button>
      </div>
      <h2>${place.name}</h2>
      <p class="neighborhood">📍 ${place.neighborhood}</p>
      <p>${place.description}</p>
      <p class="cost${isFree ? " free-badge" : ""}">${place.cost}</p>
    </article>
  `;
}

// ---------- 3. Show a list of places on the page ----------
function renderCards(placesToShow) {
  // Clear out whatever cards were there before
  cardList.innerHTML = "";

  if (placesToShow.length === 0) {
    cardList.innerHTML = `<p class="empty-message">No places found.</p>`;
  }

  for (const place of placesToShow) {
    cardList.insertAdjacentHTML("beforeend", createCard(place));
    const button = cardList.lastElementChild.querySelector(".favorite-button");
    button.setAttribute("aria-label", `Favorite ${place.name}`);
    updateFavoriteButton(button, place.name);
    button.addEventListener("click", function () {
      toggleFavorite(place.name);
      updateFavoriteButton(button, place.name);
    });
  }

  resultCount.textContent = `Showing ${placesToShow.length} places`;
}

// ---------- 4. Fill the dropdowns ----------
// Some places, like The 606 Trail, are listed in more than one neighborhood.
function getNeighborhoods(place) {
  return place.neighborhood.split(" / ");
}

// A Set keeps each option only once.
function addFilterOptions(dropdown, values) {
  for (const value of new Set(values)) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    dropdown.appendChild(option);
  }
}

// ---------- 5. Filter and sort the cards when a control changes ----------
function updateCards() {
  const query = placeSearch.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const neighborhood = neighborhoodFilter.value;
  const matches = places.filter(function (place) {
    const matchesName = place.name.toLowerCase().includes(query);
    const matchesCategory = category === "All" || place.category === category;
    const matchesNeighborhood = neighborhood === "All" || getNeighborhoods(place).includes(neighborhood);
    return matchesName && matchesCategory && matchesNeighborhood;
  });

  // Sort the filtered copy so the original order in data.js is always available.
  if (sortOrder.value === "name") {
    matches.sort((first, second) => first.name.localeCompare(second.name, "en"));
  } else if (sortOrder.value === "free") {
    matches.sort(function (first, second) {
      const firstFree = Number(first.cost === "Free");
      const secondFree = Number(second.cost === "Free");
      return secondFree - firstFree;
    });
  }

  renderCards(matches);
}

placeSearch.addEventListener("input", updateCards);
categoryFilter.addEventListener("change", updateCards);
neighborhoodFilter.addEventListener("change", updateCards);
sortOrder.addEventListener("change", updateCards);

// ---------- 6. Start the app! ----------
setDarkMode(loadDarkMode());
addFilterOptions(categoryFilter, places.map(place => place.category));
addFilterOptions(neighborhoodFilter, places.flatMap(getNeighborhoods).sort());
updateCards();
