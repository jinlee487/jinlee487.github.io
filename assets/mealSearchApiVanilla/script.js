const searchBtn = document.getElementById('search-btn');
const mealList = document.getElementById('meal');
const mealDetailsContent = document.querySelector('.meal-details-content');
const recipeCloseBtn = document.getElementById('recipe-close-btn');

// escape API data before putting it into HTML
function escapeHtml(value){
    const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
    return String(value ?? '').replace(/[&<>"']/g, c => entities[c]);
}
// only allow https links, which blocks javascript: URLs
function safeUrl(value){
    return /^https:\/\//i.test(value) ? escapeHtml(value) : '#';
}

// event listeners
searchBtn.addEventListener('click', getMealList);
mealList.addEventListener('click', getMealRecipe);
recipeCloseBtn.addEventListener('click', () => {
    mealDetailsContent.parentElement.classList.remove('showRecipe');
});


// get meal list that matches with the ingredients
function getMealList(){
    let searchInputTxt = document.getElementById('search-input').value.trim();
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(searchInputTxt)}`)
    .then(response => response.json())
    .then(data => {
        let html = "";
        if(data.meals){
            data.meals.forEach(meal => {
                html += `
                    <div class = "meal-item" data-id = "${escapeHtml(meal.idMeal)}">
                        <div class = "meal-img">
                            <img src = "${safeUrl(meal.strMealThumb)}" alt = "food">
                        </div>
                        <div class = "meal-name">
                            <h3>${escapeHtml(meal.strMeal)}</h3>
                            <a href = "#" class = "recipe-btn">Get Recipe</a>
                        </div>
                    </div>
                `;
            });
            mealList.classList.remove('notFound');
        } else{
            html = "Sorry, we didn't find any meal!";
            mealList.classList.add('notFound');
        }

        mealList.innerHTML = html;
    });
}


// get recipe of the meal
function getMealRecipe(e){
    e.preventDefault();
    if(e.target.classList.contains('recipe-btn')){
        let mealItem = e.target.parentElement.parentElement;
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(mealItem.dataset.id)}`)
        .then(response => response.json())
        .then(data => mealRecipeModal(data.meals));
    }
}

// create a modal
function mealRecipeModal(meal){
    meal = meal[0];
    let html = `
        <h2 class = "recipe-title">${escapeHtml(meal.strMeal)}</h2>
        <p class = "recipe-category">${escapeHtml(meal.strCategory)}</p>
        <div class = "recipe-instruct">
            <h3>Instructions:</h3>
            <p>${escapeHtml(meal.strInstructions)}</p>
        </div>
        <div class = "recipe-meal-img">
            <img src = "${safeUrl(meal.strMealThumb)}" alt = "">
        </div>
        <div class = "recipe-link">
            <a href = "${safeUrl(meal.strYoutube)}" target = "_blank" rel = "noopener noreferrer">Watch Video</a>
        </div>
    `;
    mealDetailsContent.innerHTML = html;
    mealDetailsContent.parentElement.classList.add('showRecipe');
}