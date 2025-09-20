// Fetch recipes (Promise) 
async function fetchRecipes() {
  const url = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch recipes");
    const data = await response.json();

    // Use map() to transform raw data
    const recipes = data.meals.map(meal => ({
      id: meal.idMeal,
      name: meal.strMeal,
      image: meal.strMealThumb,
      category: meal.strCategory
    }));

    return recipes;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Callback to update DOM
function displayRecipes(recipes) {
  const container = document.getElementById("recipes");
  container.innerHTML = "";

  if (recipes.length === 0) {
    container.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  recipes.forEach(recipe => {
    const div = document.createElement("div");
    div.classList.add("recipe");
    div.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}">
      <h3>${recipe.name}</h3>
      <p>${recipe.category}</p>
    `;
    container.appendChild(div);
  });
}

// Initialize and handle user actions
let allRecipes = [];

fetchRecipes()
  .then(recipes => {
    allRecipes = recipes; // store for later filtering
    displayRecipes(allRecipes); // callback
  })
  .catch(err => console.error("Error loading recipes:", err));

// Real-time search using filter()
document.getElementById("search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = allRecipes.filter(r => r.name.toLowerCase().includes(query));
  displayRecipes(filtered);
});

// Sorting with sort() 
document.getElementById("sort").addEventListener("click", () => {
  const sorted = [...allRecipes].sort((a, b) => a.name.localeCompare(b.name));
  displayRecipes(sorted);
});
