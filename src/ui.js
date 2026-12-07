import { setCity } from "./localStorage.js";
import { filtrage_tri, getMeteoByCity, request } from "./service/api.js";

export function displayPlant(plant) {
  let listPlants = document.querySelector("#listPlants");
  let article = document.createElement("article");
  let color=colorStock(Number(plant.quantity))
  console.log(Number(plant.quantity))
  article.className =
    "bg-white rounded-2xl border border-[#EDE4D8] shadow-[0_4px_18px_-4px_rgba(46,36,32,0.06)] hover:shadow-[0_10px_28px_-6px_rgba(46,36,32,0.1)] hover:border-[#C2603E]/40 transition-all overflow-hidden flex flex-col";
  article.innerHTML = `
    <div class="relative aspect-[16/10] bg-[#E8D5B7]/35 overflow-hidden">
                <img
                  src="${plant.image}"
                  alt="Monstera Deliciosa indoor tropical plant"
                  class="w-full h-full object-cover"
                  loading="lazy"
                >
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#E8D5B7] text-[#2E2420] shadow-xs">
                  ${plant.category}
                </span>
              </div>

              <div class="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 class="text-lg font-bold text-[#2E2420] leading-snug">${plant.name}</h3>
                  <p class="text-sm italic text-[#7A6E66]">${plant.scientificName}</p>

                  <div class="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div class="p-2.5 rounded-xl bg-[#FBF7F2] border border-[#EDE4D8]">
                      <span class="block text-[#7A6E66] font-medium">Exposure</span>
                      <span class="mt-1 flex items-center gap-1.5 font-semibold text-[#2E2420]">
                        <!-- Lucide: sun-medium -->
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-[#C2603E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="4"/>
                          <path d="M12 3v1"/><path d="M12 20v1"/><path d="M3 12h1"/><path d="M20 12h1"/>
                          <path d="m18.364 5.636-.707.707"/><path d="m6.343 17.657-.707.707"/>
                          <path d="m5.636 5.636.707.707"/><path d="m17.657 17.657.707.707"/>
                        </svg>
                        ${plant.exposition}
                      </span>
                    </div>
                    <div class="p-2.5 rounded-xl ${color} border border-[#4A5D3A]/20">
                      <span class="block text-[#4A5D3A] font-medium">In Stock</span>
                      <span class="mt-1 block font-bold text-[#4A5D3A] tabular-nums">${plant.quantity} units</span>
                    </div>
                  </div>
                </div>

                <div class="pt-4 border-t border-[#F4ECE1] flex items-center justify-between gap-3">
                  <div>
                    <span class="block text-[11px] font-medium text-[#7A6E66]">Unit Price</span>
                    <span class="text-lg font-bold text-[#2E2420] tabular-nums">${plant.price} DH</span>
                  </div>
                  <div class="flex items-center gap-2">
                  <a href="#form">
                    <button id="updatePlant" data-id="${plant.id}" type="button" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#EDE4D8] text-[#2E2420] hover:bg-[#FBF7F2] hover:border-[#C2603E]/50 transition-colors">
                      <!-- Lucide: pencil -->
                      
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
                        </svg>
                        <span>Edit</span>
                      
                    </button></a>
                    <button id="btnDelete" data-id="${plant.id}" type="button" aria-label="Delete Monstera Deliciosa" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#DC2626]/25 text-[#DC2626] hover:bg-[#DC2626]/10 transition-colors">
                      <!-- Lucide: trash-2 -->
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                      </svg>
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>`;
  listPlants.append(article);
}

function colorStock(stock){
  if(stock===0){
    return "bg-red-100"
  }else if(stock<5){
    return "bg-blue-100"
  }else{
    return "bg-green-100"
  }
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
export async function displayAll(page,search, category, order) {
  showLoadingplants();
  
  const listPlants = document.querySelector("#listPlants");
  listPlants.textContent = "";
  hideErrorPlants()
  try {
    const [data] = await Promise.all([
      filtrage_tri(page,search, category, order),
      sleep(800),                    
    ]);
    data.forEach(displayPlant);
    if(data.length===0){
     showErrorPlants("No plants found. Try another name or check the category.")
      return
    }else{
      hideErrorPlants()
    }

  } catch (error) {
    await sleep(800);
    showErrorPlants(error.message)
  } finally {
    hideLoadingPlants();
  }
}

export const afficherReferences = async () => {
  let allPlants = await request("GET", "/plants");
  let totallPants = document.getElementById("totallPants");
  let totalUnit = document.getElementById("totalUnit");
  let totalPrix = document.getElementById("totalPrix");
  let nbrPlant = document.getElementById("nbrPlant");
  nbrPlant.textContent=allPlants.length
  let totalR=allPlants.filter(p=>p.quantity>0).length
  totallPants.textContent = `${totalR} Plants`;
  let prix = allPlants.reduce(
    (total, plant) => total + Number(plant.price) * Number(plant.quantity),
    0,
  );
  let quantity = allPlants.reduce(
    (totalQuantity, plant) => totalQuantity + Number(plant.quantity),
    0,
  );
  totalPrix.textContent = `${prix} DH `;
  totalUnit.textContent = `${quantity} Units`;
};
const loader = document.querySelector("#weather-loading");

export function showLoading() {
  loader.classList.remove("hidden");
  document.getElementById("weather-error").classList.add("hidden");
}
export function hideLoading() {
  loader.classList.add("hidden");
}
const loaderPlants = document.querySelector("#plants-loading");
const plantsError = document.querySelector("#plants-error");
const errorMessage = document.querySelector("#errorMessage");

export function showLoadingplants() {
  loaderPlants.classList.remove("hidden");
}
export function showErrorPlants(message) {
  plantsError.classList.remove("hidden");
  errorMessage.textContent=message

}

export function hideLoadingPlants() {
  loaderPlants.classList.add("hidden");
}
function hideErrorPlants(){
  plantsError.classList.add("hidden");
}

let weather_heading = document.querySelector("#weather-heading");
let temperature = document.querySelector("#temperature");
let summary = document.querySelector("#summary");
let windSpead = document.querySelector("#windSpead");
let precipitation = document.querySelector("#precipitation");
let todayCity = document.querySelector("#todayCity");
let dailySummary = document.querySelector("#dailySummary");

export function displayWeatherInfo(weather, serachV) {
  weather_heading.textContent = `${weather.timezone} / ${serachV}`;
  temperature.textContent = `${weather.temperature}°C`;
  summary.textContent = `${weather.summary}`;
  windSpead.textContent = `${weather.windSpead} km/h`;
  precipitation.textContent = `(${weather.precipitation} mm)`;
  todayCity.textContent = serachV;
  dailySummary.textContent = weather.dailySummary;
}

export function clearWeather() {
  weather_heading.textContent = ``;
  temperature.textContent = ``;
  summary.textContent = ``;
  windSpead.textContent = ``;
  precipitation.textContent = ``;
  todayCity.textContent = "";
  dailySummary.textContent = "";
}
let weather_error = document.getElementById("weather-error");
export function hideWeather() {
  hideLoading();
  weather_error.classList.add("hidden");
  clearWeather();
  document.querySelector("#weather-content").classList.add("hidden");
}
let weather_error_message = document.getElementById("weather-error-message");

let weather_content =document.querySelector("#weather-content")
export async function searchWeather(city) {
  clearWeather();
  weather_error.classList.add("hidden");
  weather_content.classList.add("hidden");
  showLoading();

  try {
    const [result] = await Promise.all([
      getMeteoByCity(city),
      sleep(800),
    ]);

    if (!result.ok) {
      weather_content.classList.add("hidden");
      weather_error.classList.remove("hidden");
      weather_error_message.textContent = result.message;
      return;
    }

    weather_content.classList.remove("hidden");
    displayWeatherInfo(result.data, city);
  } catch (error) {
    weather_content.classList.add("hidden");
    weather_error_message.textContent = "Something went wrong. Please try again.";
    weather_error.classList.remove("hidden");
  } finally {
    hideLoading();
  }
}