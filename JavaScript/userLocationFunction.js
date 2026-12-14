
import store from "./store.js";
import { distanceInKm } from "./distanceCalculator.js";
import { formReader } from "./formReader.js";


export function renderLocationForm(onLocationSubmit) {  //Creates a function that takes a callback function as an argument.


  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>

  <button type="submit" class="submit">Sök</button></form>`; //Creates a form where the user can write their location and press search.

  document.querySelector(".userAdress").innerHTML = html; //grabs the element with the class "userAdress in HTML and replaces the contents in the element with the above HTML code."

  document.querySelector('input[name="location"]').value = store.location || ""; //Sets the value of the input field to the stored location if it exists, otherwise sets it to an empty string.

  document.querySelector(".searchLocation").addEventListener("submit", formReader((formData) => {  //grabs the element with class "searchLocation" and listens for the event "submit".

    store.location = formData.location.trim().toLowerCase();  // gives the value form the input with the name "location" to store.
    store.save();  //Saves the location object in store/localStorage.
    onLocationSubmit(store.location); //Calls the callback function with the location as an argument.

  }));
}