import { distanceInKm } from "./distanceCalculator.js";
export function renderLocationForm() {

  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>

  <button type="submit" class="submit">Sök</button></form>`; //Creates a form where the user can write their location and press search.

  document.querySelector(".userAdress").innerHTML = html;
}