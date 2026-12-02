import { getMeteoByCity, getPlant, request, updatePlant } from "./service/api.js";
import {
  afficherReferences,
  clearWeather,
  displayAll,
  displayWeatherInfo,
  hideLoading,
  hideWeather,
  showLoading,
} from "./ui.js";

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

afficherReferences();

let timer;
let city_search = document.getElementById("city-search");
let weather_error_message = document.getElementById("weather-error-message");
let weather_error = document.getElementById("weather-error");
let weather_content =document.querySelector("#weather-content")
city_search.addEventListener("input", () => {
  clearTimeout(timer);
  if (city_search.value.trim() === "") {
    hideWeather()
    return;
  }

  timer = setTimeout(async () => {
    clearWeather();
    showLoading();
    try {
      const result = await getMeteoByCity(city_search.value);
      if (result.ok) {
        weather_content.classList.remove("hidden");
        displayWeatherInfo(result.data, city_search.value);
      } else {
        weather_content.classList.add("hidden");
        weather_error.classList.remove("hidden");
        weather_error_message.textContent = result.message;
      }
    } catch (error) {
      weather_error_message.textContent = "Something went wrong. Please try again.";
      weather_error.classList.remove("hidden");
    } finally {
      hideLoading();
    }
  }, 500);
});

let listPlants = document.querySelector("#listPlants");
let update=document.querySelector("#update")
let form=document.getElementById("form")
let plant
let idUpdate
listPlants.addEventListener("click",async(e)=>{
  let btnUpdate=e.target.closest("#updatePlant")
  idUpdate=btnUpdate.dataset.id
  if(btnUpdate){
    plant= await getPlant(idUpdate)
    
    
    let save=document.querySelector("#save")
    let formHeader=document.querySelector("#formHeader")
    for(let item of form.elements){
        if (item.name in plant) {
          item.value = plant[item.name];
        }
    }
    update.classList.remove("hidden")
    update.classList.add("inline-flex")
    save.classList.remove("inline-flex")
    save.classList.add("hidden")
    formHeader.classList.add("hidden")
    console.log(plant)
  }
})
update.addEventListener("click",async()=>{

  const newPlant={}
  newPlant.id = idUpdate
  for(let item of form.elements){
        if (!item.name) continue;
          newPlant[item.name] = item.value;
    }
    updatePlant(newPlant)

})
