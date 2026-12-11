// function searchRecipes() {
//             const query = document.querySelector('.search-bar input').value;
//             if (query) {
//                 alert(`Searching for recipes related to: ${query}`);
//             } else {
//                 alert('Please enter a search term.');
//             }
//         }

const searchForm = document.getElementById('recipe-search-form');
const searchInput = document.getElementById('recipe-search-input');
const searchStatus = document.getElementById('search-status');
const recipes = Array.from(document.querySelectorAll('.recipe-card'));

let highlightTimout;

function clearHighlights() {
    recipes.forEach((card) => card.classList.remove("is-highlighted"));
}

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim().toLowerCase();
    clearHighlights();
    clearTimeout(highlightTimout);

    if(!query) {
        searchStatus.textContent = 'Please enter a search term.';
        searchInput.focus();
        return;
    }

    const matchedRecipes = recipes.filter((card) => {
        const searchableText = card.textContent.toLowerCase();
        return searchableText.includes(query);
    });

    if(!matchedRecipes){
        searchStatus.textContent = 'No recipes found.';
        return;
    }

    const recipeTitle = matchedRecipes[0].querySelector("h3")?.textContent || "Recipes";
    searchStatus.textContent = `Found ${matchedRecipes.length} recipe(s) related to "${query}". Highlighting "${recipeTitle}".`;

    matchedRecipes[0].classList.add("is-highlighted");
    matchedRecipes[0].scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    highlightTimout = setTimeout(() => {
        matchedRecipes[0].classList.remove("is-highlighted");
    }, 2500);
});
