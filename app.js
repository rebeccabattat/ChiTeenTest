// app.js: what the page DOES.
// It takes the list of places from data.js and turns each one into a card.

// ---------- 1. Find the parts of the page we need ----------
// Each one is looked up by its id="..." in index.html.
const cardList = document.getElementById("cards-list");
const categoryFilter = document.getElementById("category-filter");
const resultCount = document.getElementById("result-count");

// ---------- 2. Build one card ----------
// Takes ONE place and returns the HTML for its card.
function createCard(place) {
  const isFree = place.cost === "Free";
  return `
    <article class="card">
      <span class="tag">${place.category}</span>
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
    cardList.innerHTML += createCard(place);
  }

  resultCount.textContent = `Showing ${placesToShow.length} places`;
}

// ---------- 4. Fill the dropdown with categories ----------
// Looks through every place and adds each category to the menu once.
function buildCategoryOptions(allPlaces) {
  const categories = [];

  for (const place of allPlaces) {
    if (!categories.includes(place.category)) {
      categories.push(place.category);
    }
  }

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  }
}

// ---------- 5. When the dropdown changes, filter the cards ----------
categoryFilter.addEventListener("change", function () {
  const chosen = categoryFilter.value;

  if (chosen === "All") {
    renderCards(places);
  } else {
    const matches = places.filter(function (place) {
      return place.category === chosen;
    });
    renderCards(matches);
  }
});

// ---------- 6. Start the app! ----------
buildCategoryOptions(places);
renderCards(places);
