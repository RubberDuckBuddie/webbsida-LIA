
import store from "./store.js";
import { distanceInKm } from "./distanceCalculator.js";
import { formReader } from "./formReader.js";


export function renderLocationForm(onLocationSubmit) {  //Creates a function that takes a callback function as an argument.


  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>

  <button type="submit" class="submit">Sök</button></form>`; //Creates a form where the user can write their location and press search.

  document.querySelector(".userAdress").innerHTML = html; //grabs the element with the class "userAdress in HTML and replaces the contents in the element with the above HTML code."

  document.querySelector('input[name="location"]').value = store.location || ""; //Sets the value of the input field to the stored location if it exists, otherwise sets it to an empty string.

  document.querySelector(".searchLocation").addEventListener("submit", formReader(async(formData) => {  //grabs the element with class "searchLocation" and listens for the event "submit".

    store.location = formData.location.trim().toLowerCase();  // gives the value form the input with the name "location" to store.
    store.save();  //Saves the location object in store/localStorage.
    
    await geocoding(); //calling the function below.
    
    onLocationSubmit(store.location); //Calls the callback function with the location as an argument.
  }));
}


//function that connects geocoding api to search for the coordinates for the city with try catch
async function geocoding() {
  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${store.location}&count=10&language=en&format=json&countryCode=SE`);

    if (!response.ok) {
      let html = `<h1>Något gick fel :/</h1>`;

      document.querySelector(".searchLocation").innerHTML = html;
    }
    else {
      let geocodeFile = await response.json();

      store.coordinates = {
        latitude: geocodeFile.results[0].latitude,  //goes to the api, their array is called results, it collects the information from the first element and looks for latitude.
        longitude: geocodeFile.results[0].longitude
      };
      store.save(); //saves the above coordinates in store.js
      
    }
  }
  
  catch (error) {
    console.log(error);
    let html = `<h1>Något gick fel.</h1>`;

    document.querySelector(".searchLocation").innerHTML = html;
  }
}
