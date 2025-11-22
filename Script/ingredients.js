export class Ingredients {
  constructor() {}

  // get ingredients data
  async getIngredients() {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";
    document.getElementById("searchContainer").innerHTML = "";

    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    let data = await response.json();

    // show first 20 meals
    this.displayIngredients(data.meals.slice(0, 20));

    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }

  // display ingredients
  displayIngredients(arr) {
    let cartona = "";

    for (let i = 0; i < arr.length; i++) {
      //  cut long descrition
      let description = arr[i].strDescription
        ? arr[i].strDescription.split(" ").slice(0, 20).join(" ")
        : "";

      cartona += `
        <div class="col-md-3">
            <div onclick="window.ingredients.getIngredientsMeals('${arr[i].strIngredient}')" class="rounded-2 text-center cursor-pointer text-white">
                    <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                    <h3 class="mt-2">${arr[i].strIngredient}</h3>
                    <p class="text-white-50">${description}...</p>
            </div>
        </div>
        `;
    }

    document.getElementById("rowData").innerHTML = cartona;
    document.getElementById("rowData").classList.remove("d-none");
    document.getElementById("recipeDetails").classList.add("d-none");
  }
  // get ingredients meals
  async getIngredientsMeals(ingredients) {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";

    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`
    );
    let data = await response.json();
    window.home.displayRecipes(data.meals);

    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }
}
