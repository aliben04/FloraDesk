import { getMeteoByCity, request } from "./service/api.js";
import {
  afficherReferences,
  clearWeather,
  displayAll,
  displayWeatherInfo,
  hideLoading,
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
city_search.addEventListener("input", () => {
  clearTimeout(timer);
  if (city_search.value.trim() === "") {
    hideLoading();
    weather_error.classList.add("hidden");
    clearWeather();
    document.querySelector("#weather-content").classList.add("hidden");
   
    return;
  }

  timer = setTimeout(async () => {
    clearWeather();
    showLoading();
    try {
      const result = await getMeteoByCity(city_search.value);
      if (result.ok) {
        document.querySelector("#weather-content").classList.remove("hidden");
        displayWeatherInfo(result.data, city_search.value);
      } else {
        document.querySelector("#weather-content").classList.add("hidden");
        weather_error.classList.remove("hidden");
        weather_error_message.textContent = result.message;
      }
    } catch (error) {
      weather_error_message.textContent =
        "Something went wrong. Please try again.";
      weather_error.classList.remove("hidden");
    } finally {
      hideLoading();
    }
  }, 500);
});
