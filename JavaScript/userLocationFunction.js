
import store from "./store.js";
import { formReader } from "./formReader.js";


export function renderLocationForm(onLocationSubmit) {  //Creates a function that takes a callback function as an argument.

  //Creates a form where the user can write their location and press search.
  let html = `<form class="searchLocation"><label>Vilken stad bor du i?
  <input type="text" name="location" required></label>
  <button type="submit" class="submit">Sök</button></form> 
  <p class="locationMessage"></p>`;

  document.querySelector(".userAdress").innerHTML = html; //grabs the element with the class "userAdress in HTML and replaces the contents in the element with the above HTML code."

  document.querySelector('input[name="location"]').value = store.location || ""; //Sets the value of the input field to the stored location if it exists, otherwise sets it to an empty string.

  document.querySelector(".searchLocation").addEventListener("submit", formReader(async (formData) => {  //grabs the element with class "searchLocation" and listens for the event "submit".

    document.querySelector(".locationMessage").textContent = "";
    

    const location = formData.location.trim();  //declares the value location.

    //Makes sure there is a valid input, if not the error message is shown. 
    // Catches multiple spaces as input
    if (!location) {
      showMessage("Ingen stad med det namnet hittades");
      return;
    }

    store.location = formData.location.trim().toLowerCase();  // gives the value from the input with the name "location" to store.
    store.save();  //Saves the location object in store/localStorage.

    const cityFound = await geocoding(); //calling the function below, if a valid result/input was found

    if (cityFound) {
      onLocationSubmit(store.location); //Calls the callback function with the location as an argument.
    }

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
      console.log(geocodeFile);

      // Checks that geocodeFile.results is not undefined.
      // Catches errors like made up city names (for example: Rasjdhjehf)
      // Or errors where we get a result back, but its empty
      if (!geocodeFile.results || geocodeFile.results.length === 0) {
        showMessage("Ingen stad med det namnet hittades");
        return false; //No city was found, don't save it to store
      }

      store.coordinates = {
        //latitude: geocodeFile.results[0].latitude,  //goes to the api, their array is called results, it collects the information from the first element and looks for latitude.
        //longitude: geocodeFile.results[0].longitude

        lat: geocodeFile.results[0].latitude, //Bug fix, changed the coordinate property names from latitude and longitude to lat and lng to ensure compatibility with the distance calculator.
        lng: geocodeFile.results[0].longitude

      };
      store.save(); //saves the above coordinates in store.js

      return true; //A city was found, save it to the store     
    }
  }

  catch (error) {
    console.log(error);
    let html = `<h1>Något gick fel.</h1>`;

    document.querySelector(".searchLocation").innerHTML = html;

    return false; //Something went wrong, don't save
  }
}

//Function for user feedback when a faulty input is given, with a timer
function showMessage(message) {
  const messageElement =
    document.querySelector(".locationMessage");

  messageElement.textContent = message;

  setTimeout(() => {
    messageElement.textContent = "";
  }, 3000);
}