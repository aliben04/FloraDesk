import { request } from "./service/api.js";
import { afficherReferences, displayAll } from "./ui.js";

let totalePages = document.querySelector("#totalePages");
let nbrPage = document.querySelector("#nbrPage");
let nextP = document.querySelector("#nextP");
let previous = document.querySelector("#previous");
let allPlants = await request("GET", "/plants");

let totalp = Math.floor(allPlants.length / 9);

let page = 1;

displayAll(page);

nextP.addEventListener("click", () => {
  if (page < totalp) {
    page++;
    displayAll(page);
    nbrPage.textContent = page;
  }
});

previous.addEventListener("click", () => {
  if (page > 1) {
    page--;
    displayAll(page);
    nbrPage.textContent = page;
  }
});

nbrPage.textContent = page;
totalePages.textContent = totalp;

afficherReferences()
