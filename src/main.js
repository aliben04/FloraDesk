import { getMeteoByCity, request } from "./service/api.js";
import { afficherReferences, displayAll, displayWeatherInfo } from "./ui.js";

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
let result=await getMeteoByCity("safi")
console.log(result.data)
let timer;
let city_search=document.getElementById("city-search")
city_search.addEventListener("input",()=>{
  clearTimeout(timer)
  timer=setTimeout(async()=>{
    const result = await getMeteoByCity(city_search.value);
    if (result.ok) {
      displayWeatherInfo(result.data,city_search.value)
    } else {
      console.log(result.message); 
    }
    
  },500)
})
