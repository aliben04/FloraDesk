import { getAllPlants } from "./service/api.js";
import { displayPlant } from "./ui.js";

let data= await getAllPlants(1)
data.forEach(element => {
    displayPlant(element)
});