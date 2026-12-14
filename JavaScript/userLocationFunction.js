
import store from "./store.js";
import { distanceInKm } from "./distanceCalculator.js";
import { formReader } from "./formReader.js";


export function renderLocationForm() {


  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>

  <button type="submit" class="submit">Sök</button></form>`; //Creates a form where the user can write their location and press search.

  document.querySelector(".userAdress").innerHTML = html; //grabs the element with the class "userAdress in HTML and replaces the contents in the element with the above HTML code."

  document.querySelector(".searchLocation").addEventListener("submit", formReader((formData) => {  //grabs the element with class "searchLocation" and listens for the event "submit".

    store.location = formData.location;  // gives the value form the input with the name "location" to store.
    store.save();  //Saves the location object in store/localStorage.

    geocoding(); //calling the function below.
  }));
}


//function that connects geocoding api to search for the coordinates for the city with try catch
async function geocoding() { 
  try {
    const geocode = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${store.location}&count=10&language=en&format=json&countryCode=SE`);

    if (!geocode.ok) {
      let html = `<h1>Något gick fel :/</h1>`;  

      document.querySelector(".searchLocation").innerHTML = html;
    }
    else {
      let geocodeFile = await geocode.json();
      console.log(geocodeFile);
    }
  }
  catch (error) {
    console.log(error);
    let html = `<h1>Något gick fel.</h1>`;

    document.querySelector(".searchLocation").innerHTML = html;
  }
}
