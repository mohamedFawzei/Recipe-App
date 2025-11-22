export class Categories {
  constructor() {}

  async getCategories() {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";
    document.getElementById("searchContainer").innerHTML = "";

    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    let data = await response.json();

    this.displayCategories(data.categories);
    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }

  // display categories
  displayCategories(arr) {
    let cartona = "";
    for (let i = 0; i < arr.length; i++) {
      let description = arr[i].strCategoryDescription
        .split(" ")
        .slice(0, 20)
        .join(" ");

      cartona += `
        <div class="col-md-3 mb-4">
            <div onclick="window.categories.getCategoryMeals('${arr[i].strCategory}')" class="layer position-relative overflow-hidden rounded-2 cursor-pointer">
                <img src="${arr[i].strCategoryThumb}" class="w-100" alt="${arr[i].strCategory}">
                <div class="overlay-bg text-center p-2 flex-column">
                    <h3 class="fw-bold mb-1">${arr[i].strCategory}</h3>
                    <p class="fs-6 m-0 text-black text-truncate-multiline">${description}...</p>
                </div>
            </div>
        </div>
        `;
    }
    document.getElementById("rowData").innerHTML = cartona;
    document.getElementById("rowData").classList.remove("d-none");
    document.getElementById("recipeDetails").classList.add("d-none");
  }

  // Get Category Meals
  async getCategoryMeals(category) {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    let data = await response.json();
    window.home.displayRecipes(data.meals);
    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }
}
