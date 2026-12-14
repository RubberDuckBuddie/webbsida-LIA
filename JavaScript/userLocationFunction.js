
import store from "./store.js";
import { distanceInKm } from "./distanceCalculator.js";
import { formReader } from "./formReader.js";


export function renderLocationForm() {


  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>

  <button type="submit" class="submit">Sök</button></form>`; //Creates a form where the user can write their location and press search.

  document.querySelector(".userAdress").innerHTML = html; //grabs the element with the class "userAdress in HTML and replaces the contents in the element with the above HTML code."

  document.querySelector(".searchLocation").addEventListener("submit", formReader((formData) => {  //grabs the element with class "searchLocation" and listens for the event "submit".

    store.location = formData.location.trim().toLowerCase();  // gives the value form the input with the name "location" to store.
    store.save();  //Saves the location object in store/localStorage.

  }));
}