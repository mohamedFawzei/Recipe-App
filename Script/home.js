export class Home {
  constructor() {
    this.getRecipes();
  }

  async getRecipes() {
    // shpw loading
    document.getElementById("loading").classList.remove("d-none");

    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=`
      );
      const data = await response.json();
      this.displayRecipes(data.meals);
    } catch (error) {
      console.log(error);
    } finally {
      // hide loading
      document.getElementById("loading").classList.add("d-none");
    }
  }

  displayRecipes(list) {
    let cartona = ``;
    for (let i = 0; i < list.length; i++) {
      cartona += `
            <div class="col-md-3 mb-4">
                <div class="layer" onclick="window.home.getRecipeDetails('${list[i].idMeal}')">
                    <img src="${list[i].strMealThumb}" alt="${list[i].strMeal}">
                    <div class="overlay-bg">
                        <p>${list[i].strMeal}</p>
                    </div>
                </div>
            </div>
            `;
    }
    document.getElementById("rowData").innerHTML = cartona;
    document.getElementById("rowData").classList.remove("d-none");
    document.getElementById("recipeDetails").classList.add("d-none");
  }

  async getRecipeDetails(id) {
    document.getElementById("rowData").classList.add("d-none");
    document.getElementById("recipeDetails").classList.remove("d-none");

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await response.json();

    this.displayRecipeDetails(data.meals[0]);
  }

  displayRecipeDetails(meal) {
    let ingredients = ``;
    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredients += `<li class="alert alert-info m-2 p-1">${
          meal[`strMeasure${i}`]
        } ${meal[`strIngredient${i}`]}</li>`;
      }
    }

    let tags = meal.strTags?.split(",");
    if (!tags) tags = [];
    let tagsStr = "";
    for (let i = 0; i < tags.length; i++) {
      tagsStr += `<li class="alert alert-danger m-2 p-1">${tags[i]}</li>`;
    }

    let cartona = `
        <div class="col-md-4 text-white">
            <img class="w-100 rounded-3" src="${meal.strMealThumb}" alt="">
            <h2 class="mt-2">${meal.strMeal}</h2>
        </div>
        <div class="col-md-8 text-white text-start">
            <h3>Instructions</h3>
            <p>${meal.strInstructions}</p>
            <h3>Area : ${meal.strArea}</h3>
            <h3>Category : ${meal.strCategory}</h3>
            <h3>Recipes :</h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">
                ${ingredients}
            </ul>
            <h3>Tags :</h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">
                ${tagsStr}
            </ul>
            <a target="_blank" href="${meal.strSource}" class="btn btn-success">Source</a>
            <a target="_blank" href="${meal.strYoutube}" class="btn btn-danger">Youtube</a>
             <button class="btn btn-warning w-100 mt-3" onclick="window.home.getRecipes()">Back to Home</button>
        </div>
        `;

    document.getElementById("recipeDetails").innerHTML = cartona;
  }
}
