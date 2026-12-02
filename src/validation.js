import { request } from "./service/api.js";

export function validateRegex(input, regex) {
  const isValid = regex.test(input.value.trim());
  const error = input.nextElementSibling;

  input.classList.toggle("border-2", !isValid);
  input.classList.toggle("border-red-500", !isValid);

  if (error) {
    error.textContent = isValid ? "" : `Invalid ${input.name}`;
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

  if (error) {
    error.textContent = exist ? `this name ${name.value} is already used` : "";
    error.classList.toggle("text-red-500", exist);
  }
  return !exist;
}



export function validSelect(select) {
  const isEmpty = select.value === "";
  const error = select.nextElementSibling;

  select.classList.toggle("border-2", isEmpty);
  select.classList.toggle("border-red-500", isEmpty);

  if (error) {
    error.textContent = isEmpty ? `Invalid ${select.name}` : "";
    error.classList.toggle("text-red-500", isEmpty);
  }

  return !isEmpty; 
}