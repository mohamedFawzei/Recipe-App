export class Area {
  constructor() {}
  async getArea() {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";
    document.getElementById("searchContainer").innerHTML = "";

    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    let data = await response.json();

    this.displayArea(data.meals);
    // hide loadign
    document.getElementById("loading").classList.add("d-none");
  }

  // display area
  displayArea(arr) {
    let cartona = "";

    for (let i = 0; i < arr.length; i++) {
      cartona += `
        <div class="col-md-3">
            <div onclick="window.area.getAreaMeals('${arr[i].strArea}')" class="rounded-2 text-center cursor-pointer text-white">
                    <i class="fa-solid fa-house-laptop fa-4x"></i>
                    <h3>${arr[i].strArea}</h3>
            </div>
        </div>
        `;
    }

    document.getElementById("rowData").innerHTML = cartona;
    document.getElementById("rowData").classList.remove("d-none");
    document.getElementById("recipeDetails").classList.add("d-none");
  }

  //bring meals based on the country
  async getAreaMeals(area) {
    // show loading
    document.getElementById("loading").classList.remove("d-none");

    document.getElementById("rowData").innerHTML = "";

    let response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
    );
    let data = await response.json();
    window.home.displayRecipes(data.meals);

    // hide loading
    document.getElementById("loading").classList.add("d-none");
  }
}
