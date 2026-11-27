

const grid = document.getElementById("grid");
const statusText = document.getElementById("status");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const areaSelect = document.getElementById("area");
const allTab = document.getElementById("all-tab");
const favTab= document.getElementById("fav-tab")
const favCount = document.getElementById("fav-count");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

let favorites = [];
try {
    favorites = JSON.parse (localStorage.getItem("recipieFavorites")) || [];
} catch (err) {
    console.log("couldnot read favorites", err);
}

let view ="all";
let searchTimer;

async function getJSON(path ) {
    const response = await fetch(API + path);
    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }
    return response.json();
}

function isFavorite(id) {
    return favorites.some(function (meal) {
        return meal.idMeal === id;
    });
}

function cardHTML(meal) {
    const info = [meal.strCategory, meal.strArea].filter(Boolean).join(" - ");

    return `
      <div class="card">
        <img src="${meal.strMealThumb}/preview" alt="${meal.strMeal}">
        <h3>${meal.strMeal}</h3>
        <p class="small">${info || "Recipie"}</p>
        <div class="card-buttons">
          <button class="heart ${isFavorite(meal.idMeal) ? "active" : ""}" data-fav="${meal.idMeal}"> <3 </button>
          <button data-open="${meal.idMeal}">View recipie</button>
        </div>
      <div
    `;
}

function showRecipies(meals) {
    if (!meals || meals.length === 0) {
        grid.innerHTML = <p class='empty'>No recipies found.</p>;
        return;
    }
    grid.innerHTML = meals.map(cardHTML).join("");
}

function updateFavCount() {
    favCount.textContent = favorites.length;
}

function saveFavorites() {
    localStorage.setItem("recipieFavorites", JSON.stringify(favorites));
    updateFavCount();
}

async function loadFeatured() {
    view = "all";
    statusText.textContent = "Loading Recipies...";
    grid.innerHTML = "";
    
    try {
        const requests = [];
        for (let i = 0; i <6; i++) {
            requests.push(getJSON("random.php"));
        }

        const results = await Promise.all(requests);

        const meals = [];
        const ids = [];
        results.forEach(function (result) {
            const meal = result.meals[0];
            if (ids.indexOf(meal.idMeal) === -1) {
                ids.push(meal.idMeal);
                meals.push(meal);
            }
        });

        showRecipies(meals);
        statusText.textContent = "Here are some recipies to start w/";
    }   catch (err) {
        console.log(err);
        grid.innerHTML = "";
        statusText.textContent = "Something went rong, try again.";
    }
}

async function dosearch() {
    const query = searchInput.value.trim();

    if (query === "") {
        if (categorySelect.value) {
            return loadCategory();
        }
        if (areaSelect.value) {
            return loadArea();
        }
        return loadFeatured();
    }

    view = "all";
    statusText.textContent = "Searching...";
    grid.innerHTML = "";

    try {}
}