export class Search {
  constructor() {}

  showSearchInputs() {
    document.getElementById("searchContainer").innerHTML = `
            <div class="col-md-6">
                <input onkeyup="window.search.searchByName(this.value)" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
            </div>
            <div class="col-md-6">
                <input onkeyup="window.search.searchByFirstLetter(this.value)" maxlength="1" class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
            </div>
        `;

    document.getElementById("rowData").innerHTML = "";
    document.getElementById("recipeDetails").classList.add("d-none");
    document.getElementById("rowData").classList.remove("d-none");
  }

  // search with name
  async searchByName(term) {
    // show loading
    document.getElementById("loading").classList.remove("d-none");
    document.getElementById("rowData").innerHTML = "";
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${term}`
    );
    let data = await response.json();
    if (data.meals) {
      this.displayData(data.meals);
    }
    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }

  // search with letter
  async searchByFirstLetter(term) {
    // show loading
    document.getElementById("loading").classList.remove("d-none");
    if (term == "") term = "a";
    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${term}`
    );
    let data = await response.json();

    if (data.meals) {
      this.displayData(data.meals);
    }
    // hide loading
     document.getElementById("loading").classList.add("d-none");
  }

  displayData(list) {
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
  }
}
