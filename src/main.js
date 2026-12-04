import { getCity, setCity } from "./localStorage.js";
import { addPlant, deletePlant, getMeteoByCity, getPlant, request, updatePlant } from "./service/api.js";
import {
  afficherReferences,
  clearWeather,
  displayAll,
  displayWeatherInfo,
  hideLoading,
  hideWeather,
  searchWeather,
  showLoading,
} from "./ui.js";
import { validateForm } from "./validation.js";

let totalePages = document.querySelector("#totalePages");
let nbrPage = document.querySelector("#nbrPage");
let nextP = document.querySelector("#nextP");
let previous = document.querySelector("#previous");

let sort_plants=document.getElementById("sort-plants")
let filter_category=document.getElementById("filter-category")
let search=document.getElementById("inventory-search")

let totalPages = 1;
const LIMIT = 9;
let page = 1;

displayAll(page,filter_category.value,sort_plants.value)
refresh()
nextP.addEventListener("click", () => {
  if (page < totalPages) {
    page++;
    
    refresh()
  }
});

previous.addEventListener("click", () => {
  if (page > 1) {
    page--;
    refresh()
  }
});

sort_plants.addEventListener("change",()=>{
  page =1
  refresh()
})
filter_category.addEventListener("change",()=>{
   page =1
    refresh()

})
let timerSearch;
search.addEventListener("input",()=>{
  clearTimeout(timerSearch);
  timerSearch=setTimeout(async()=>{
    page =1
    refresh()
  },1000)
   

})

nbrPage.textContent = page;


afficherReferences();

let timer;
let city_search = document.getElementById("city-search");

city_search.addEventListener("input", () => {
  clearTimeout(timer);
  if (city_search.value.trim() === "") {
    hideWeather()
    return;
  }

  timer = setTimeout(async () => searchWeather(city_search.value), 500);
});

let lastCity=getCity()
if(lastCity){
  city_search.value=lastCity
  searchWeather(lastCity)
}
let listPlants = document.querySelector("#listPlants");
let update=document.querySelector("#update")
let form=document.getElementById("form")
let delete_modal=document.getElementById("delete-modal")
let plant
let idUpdate
let iddelete
listPlants.addEventListener("click",async(e)=>{
  let btnUpdate=e.target.closest("#updatePlant")
  let btnDelete=e.target.closest("#btnDelete")
  
  if(btnUpdate){
    idUpdate=btnUpdate.dataset.id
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
  }
  if(btnDelete){
    iddelete=btnDelete.dataset.id
    delete_modal.classList.remove("hidden")
  }
})

let yes = document.querySelector("#confirm-delete")
let no = document.querySelector("#cancel-delete")
yes.addEventListener("click",async(e)=>{
  try {
      await deletePlant(iddelete)
    } catch (error) {
      console.log(error.message)
    }
    delete_modal.classList.add("hidden")
})
no.addEventListener("click",(e)=>{
  delete_modal.classList.add("hidden")
})




form.addEventListener("submit",async (e)=>{
  e.preventDefault()
  if(!(await validateForm(form,idUpdate))) return ;
  const plant={}
  for(let item of form.elements){
    if (!item.name) continue;
      plant[item.name] = item.value;
  }
  try {
    if(idUpdate){
      plant.id=idUpdate
      await updatePlant(plant)
      idUpdate=null
    }else{
      plant.id = Date.now()
      await addPlant(plant)
    }
    form.reset()
  } catch (error) {
     console.log(error.message);
  }
})


async function getTotalPages(category,searchVa) {
  let url = `/plants?`;

  if (category !== "all") {
    url += `category=${encodeURIComponent(category)}&`;
  }

  if (searchVa !== "") {
    url += `name=${encodeURIComponent(searchVa)}&`;
  }
  const plants = await request("GET", url);
  return Math.max(1, Math.ceil(plants.length / LIMIT)); 
}


async function refresh() {
  totalPages = await getTotalPages(filter_category.value,search.value);

  if (page > totalPages) page = totalPages;  

  await displayAll(page,search.value, filter_category.value, sort_plants.value);

  previous.disabled = page === 1;
  nextP.disabled = page === totalPages;

  totalePages.textContent =totalPages
  nbrPage.textContent =page
}
