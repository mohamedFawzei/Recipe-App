import { Home } from "./home.js";
import { Search } from "./search.js";
import { Categories } from "./categories.js";
import { Area } from "./area.js";
import { Ingredients } from "./ingredients.js";
import { Contact } from "./contact.js";


const bars = document.querySelector(".bars");
const xMark = document.querySelector(".fa-xmark");
const navbar = document.querySelector("#navbar");
const whiteSidebar = document.querySelector("#white-sidebar");
const links = document.querySelectorAll("#navbar .nav-link");

function closeSidebar() {
  bars.classList.remove("d-none");
  xMark.classList.add("d-none");
  navbar.classList.remove("navbar-open");
  whiteSidebar.classList.remove("shift-left");

  gsap.to(links, {
    y: 200,
    opacity: 0,
    stagger: 0.1,
    duration: 0.35,
    ease: "back.in(1.5)",
  });
}

if (bars) {
  bars.addEventListener("click", () => {
    bars.classList.add("d-none");
    xMark.classList.remove("d-none");
    navbar.classList.add("navbar-open");
    whiteSidebar.classList.add("shift-left");

    gsap.fromTo(
      links,
      { y: 300, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        delay: 0.2,
        duration: 0.35,
      }
    );
  });

  xMark.addEventListener("click", closeSidebar);
}

// definitions classes and make it global
const home = new Home();
const search = new Search();
const categories = new Categories();
const area = new Area();
const ingredients = new Ingredients();
const contact = new Contact();

window.home = home;
window.search = search;
window.categories = categories;
window.area = area;
window.ingredients = ingredients;
window.contact = contact;

// search Event
document.getElementById("searchLink").addEventListener("click", () => {
  closeSidebar();
  search.showSearchInputs();
});

// categories Event
document.getElementById("categoriesLink").addEventListener("click", () => {
  closeSidebar();
  categories.getCategories();
});

// area Event
document.getElementById("areaLink").addEventListener("click", () => {
  closeSidebar();
  area.getArea();
});

// ingredients Event
document.getElementById("ingredientsLink").addEventListener("click", () => {
  closeSidebar();
  ingredients.getIngredients();
});

// contact Event
document.getElementById("contactLink").addEventListener("click", () => {
  closeSidebar();
  contact.showContact();
});
