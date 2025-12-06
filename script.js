const search = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const mealsEl = document.getElementById("meals");
const resultHeading = document.getElementById("result-heading");
const singleMealEl = document.getElementById("single-meal");

// Search Meals
searchBtn.addEventListener("click", () => {
  const term = search.value.trim();

  if (!term) {
    alert("Please enter a meal name");
    return;
  }

  fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`)
    .then(res => res.json())
    .then(data => {
      resultHeading.innerHTML = `<h2>Search results for "${term}"</h2>`;
      mealsEl.innerHTML = "";

      if (data.meals === null) {
        resultHeading.innerHTML = `<h2>No results found for "${term}"</h2>`;
        return;
      }

      data.meals.forEach(meal => {
        const mealDiv = document.createElement("div");
        mealDiv.classList.add("meal");

        mealDiv.innerHTML = `
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <h3>${meal.strMeal}</h3>
        `;

        mealDiv.addEventListener("click", () => showMealDetails(meal));

        mealsEl.appendChild(mealDiv);
      });
    });
});

// Show Meal Info
function showMealDetails(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(
        `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
      );
    }
  }

  singleMealEl.innerHTML = `
    <div class="single-meal">
      <h2>${meal.strMeal}</h2>
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

      <div class="single-meal-info">
        <p><strong>Category:</strong> ${meal.strCategory}</p>
        <p><strong>Area:</strong> ${meal.strArea}</p>
      </div>

      <h3>Instructions</h3>
      <p>${meal.strInstructions}</p>

      <h3>Ingredients</h3>
      <ul>
        ${ingredients.map(i => `<li>${i}</li>`).join("")}
      </ul>
    </div>
  `;
}
