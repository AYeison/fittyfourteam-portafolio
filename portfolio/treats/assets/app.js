(() => {
  const recipes = Array.from(document.querySelectorAll('.recipe-grid details'));
  recipes.forEach(recipe => recipe.addEventListener('toggle', () => {
    if (!recipe.open) return;
    recipes.forEach(other => { if (other !== recipe) other.open = false; });
  }));
})();
