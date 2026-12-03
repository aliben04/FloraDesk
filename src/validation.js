import { request } from "./service/api.js";

export function validateRegex(input, regex) {
  const isValid = regex.test(input.value.trim());
  const error = input.nextElementSibling;

  input.classList.toggle("border-2", !isValid);
  input.classList.toggle("border-red-500", !isValid);

  if (error) {
    error.innerHTML = isValid ? "" : `<i class="fa-regular fa-circle-xmark"></i> Invalid ${input.name}`;
    error.classList.toggle("text-red-500", !isValid);
  }

  return isValid;
}

export async function validNameExist(name, currentId) {
  const listPlants = await request("GET", "/plants");
  let exist = listPlants.some(
    (pl) =>
      pl.name.trim().toLowerCase() === name.value.trim().toLowerCase() &&
      String(pl.id) !== String(currentId),
  );
  const error = name.nextElementSibling;
  name.classList.toggle("border-2", exist);
  name.classList.toggle("border-red-500", exist);

  if (exist) {
    error.innerHTML = exist ? `<i class="fa-regular fa-circle-xmark"></i> this name ${name.value} is already used` : "";
    error.classList.toggle("text-red-500", exist);
    return false
  }
  return true;
}


export function validSelect(select) {
  const isEmpty = select.value === "";
  const error = select.nextElementSibling;

  select.classList.toggle("border-2", isEmpty);
  select.classList.toggle("border-red-500", isEmpty);

  if (error) {
    error.innerHTML = isEmpty ? `<i class="fa-regular fa-circle-xmark"></i> Invalid ${select.name}` : "";
    error.classList.toggle("text-red-500", isEmpty);
  }

  return !isEmpty; 
}

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]{2,}(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;
const quantityRegex = /^[1-9]\d{0,5}$/;
const priceRegex = /^(?:0|[1-9]\d{0,6})(?:\.\d{1,2})?$/;
const imageRegex =  /^https:\/\/\S+\.(png|jpe?g|webp|gif)$/i;

export async function validateForm(form, editingId = null) {
  const { name, scientificName, quantity, price, image, category, exposition } = form.elements;

  const results = [
    validateRegex(name, nameRegex),
    validateRegex(scientificName, nameRegex),
    validateRegex(quantity, quantityRegex),
    validateRegex(price, priceRegex),
    validateRegex(image, imageRegex),
    validSelect(category),
    validSelect(exposition),
  ];

  if (results[0]) {
    results.push(await validNameExist(name, editingId));
  }

  return results.every(result => result === true);
}