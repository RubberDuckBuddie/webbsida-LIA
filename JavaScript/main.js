// ---------------- imports ------------------

import { collectTechnologies } from "./technologies.js";
import { renderLocationForm } from "./userLocationFunction.js";
import { filteringByTechnologies, filterInternships } from "./fileringByTechnologies.js";
import { distanceInKm } from "./distanceCalculator.js"; // Get the function that calculates the distance between two locations.
import { fillDurationSelect, filterByDuration } from "./durationFilter.js";
import { saveInternshipNote, getInternshipNotes } from "./internshipNotes.js"; //Handles users notes
import { renderPreviousLIAForm } from "./previousLIAForm.js";
import { updateTabHitCount } from "./tabs.js";

// ---------------- imports ------------------

import store from './store.js';

// ------------------- declarations -------------------

let chosenTechnologies = store.chosenTechnologies || []; // Default to an empty array if not set in store
let maxDistance = store.maxDistance ?? null; // Default to null if not set in store

const distanceSelect = document.querySelector("#maxDistance");
const durationSelect = document.querySelector("#durationSelect");

if (maxDistance !== null) {
  distanceSelect.value = maxDistance; // Set the select value to the stored maxDistance if it exists
}

distanceSelect.addEventListener("change", function() {
  if (distanceSelect.value === "") {
    maxDistance = null; // Reset to null if no distance is selected
  } else {
    maxDistance = Number(distanceSelect.value);
  }
  saveSettings(); // Save the updated maxDistance to localStorage
  
  // temporarily log the maxDistance to verify it's being set correctly
  // console.log("Maxavståndet är nu: ", maxDistance);
  showFilteredInternships(); // Draw the cards again when km changes
});

// ---------------- Catch empy json ------------------

let internships = [];

try {
  const response = await fetch('./data/internships.json');

  if (!response.ok) {
    let html = `<h1>Kunde inte ladda annonsfilen.</h1>`;

    document.querySelector("body").innerHTML = html;
  }
  else {
    internships = await response.json();

    if (internships.length === 0) {
      let html = `<h1>Annonsfilen är tom.</h1>`;
      document.querySelector("body").innerHTML = html;
    }
  }
}
catch (error) {
  let html = `<h1>Något gick fel.</h1>`;

  document.querySelector("body").innerHTML = html;
}

// ------------------- filtering -------------------

const filterButton =
  document.querySelector(".filterButton");
const filterPanel =
  document.querySelector(".filterPanel");


const allTechnologies = collectTechnologies(internships);

filterPanel.innerHTML =
  filteringByTechnologies(allTechnologies);

const applyFilterButton =
  document.querySelector(".applyFilter");

const clearFilterButton =
  document.querySelector(".clearFilter");

function applyAllFilters() {

  // Find out which checkboxes have been checked, returns a NodeList. 
  const checkedBoxes = document.querySelectorAll(
    '.filterPanel input[type="checkbox"]:checked'
  );

  // Change NodeList to a new array with technologie names
  chosenTechnologies = [...checkedBoxes].map(
    checkbox => checkbox.value
  );

  // Save the users chosen filtering options
  saveSettings();

  // Filter and render internships
  showFilteredInternships();
}

// Opens and closes the filter panel when the filter button is clicked.
filterButton.addEventListener("click", () => {

  filterPanel.hidden =
    !filterPanel.hidden;

});

// Applies the selected filters when the "Visa resultat" button is clicked, 
// now using the applyAllFilters function
applyFilterButton.addEventListener(
  "click",
  applyAllFilters
);

// Clears the filters
clearFilterButton.addEventListener("click", () => {

  // Resets the values of chosenTechnologies
  chosenTechnologies = [];
  maxDistance = null;

  // Unticks all checkboxes
  document.querySelectorAll(
    '.filterPanel input[type="checkbox"]'
  ).forEach(checkbox => {
    checkbox.checked = false;
  });

  // resets the distance-menu and the internship length menu
  distanceSelect.value = "";
  durationSelect.value = "";

  // Saves the changed
  saveSettings();

  // Updates the internships shown
  showFilteredInternships();
})

// ---------------- Create internship cards ------------------

function createInternshipCard(internship) {
  // Fetch previously saved notes
  const savedNotes = getInternshipNotes();

  // Fetch saved favorites
  const favoriteIds = store.favoriteIds || [];

  return internship.map(({ id, title, company, city, applicationDeadline, technologies, startDate, weeks, contact }) => `
    <article class="card">
      <button type="button" class="bookmarkButton" data-id="${id}"
        aria-label="Favoritmarkera annons" aria-pressed="${favoriteIds.includes(id)}">
        ${favoriteIds.includes(id) ? "★" : "☆"}
      </button>
      
      <h3>${title}</h3>
      <p><b>${company}</b></p>
      <p>Stad: ${city}</p>
      <p>Tekniker: ${technologies.join(', ')}</p>
      <p class="startDate">
      <span class="label">Startdatum: </span>
      <span class="date">${startDate}</span>
      </p>
      <p class="startDate">
      <span class="label">Antal veckor: </span>
      <span class="date">${weeks}</span>
      </p>
      <p class="deadline">
        <span class="label">Sista ansökningsdag:</span>
        <span class="date">${applicationDeadline}</span>
      </p>
      <p class="startDate">
      <span class="label">Kontaktuppgifter: </span>
      <span class="contactDetails">${contact.name}<br>
      Email: <a href="mailto:${contact.email}">${contact.email}</a></span>
      </p>
      <div class="internshipNotes">
      <textarea aria-label="Anteckning för ${company}" placeholder="Skriv en anteckning...">${savedNotes[id] ?? ""}</textarea>
      <button type="button" class="saveNoteButton" data-id="${id}">Spara anteckning</button>
      </div>
    </article>
  `).join('');
}
const fields = document.querySelectorAll("input[id], textarea[id], select[id]");

const ids = [...fields].map(field => field.id);

console.log(ids.filter((id, index) => ids.indexOf(id) !== index));
  
function renderSavedListings() {
  const favoriteIds = store.favoriteIds || [];

  const savedInternships = internships.filter(internship => {
    return favoriteIds.includes(internship.id);
  });

  const message = document.querySelector("#emptySavedListingsMessage");
  const cards = document.querySelector("#savedListingsCards");

  message.hidden = savedInternships.length > 0;
  cards.innerHTML = createInternshipCard(savedInternships);
}

function expiredInternships() {

    let today = new Date();
    today.setHours(0, 0, 0, 0); //makes the date avalible until 00.00 at midnight for the next date.

    internships = internships.filter(internship => {  //filters through the internships individual object and only shows what is returned true.

      let deadline = new Date(internship.applicationDeadline);
      return deadline >= today; //Compares the todays date to the expiry date of the deadline
    });
}

// ---------------- Log distances ------------------

// Store the original list of internships for distance calculations
//const allInternships = internships; Code clean up, not used anymore

let homeLocation = store.coordinates || null; // The users's home location, set when a city is found.

function logDistances() { //Bug fix, cityName isn't used anymore

  homeLocation = store.coordinates || null; //Bug fix, changed homeLocaton = homeInternship.location to store.coordinates to get the coordinates saved in store.
  // console.log("lat:", homeLocation.lat);
  // console.log("lng:", homeLocation.lng);
  // console.log("hemortens koordinater:", homeLocation);
  // console.log("Annonsens koordinater:", internships[0].location);
 
  applyAllFilters(); // Draw the cards again with the filter 
  //Previous code below
 /* const city = cityName.trim().toLowerCase();
  const homeInternship = allInternships.find(internship =>
    internship.city.toLowerCase() === city
  );
  // If the city is not found, log a message and return early
  if (!homeInternship) {
    console.log("Stad hittades inte:", cityName);
    return;
  }
  homeLocation = homeInternship.location; // Remember where the user lives
  showFilteredInternships(); // Draw the cards again with the filter

  // Log distances for each internship
 */ for (const internship of internships) {
    // Calculate the distance between the home internship and the current internship
    const distance = distanceInKm(homeLocation, internship.location);  //Bug fix, changed first argument, homeInternship.location, to homeLocation
  }
}


// Show the internship if its remote, if no max distance is chosen, or if it is close enough
function shouldShowInternship(internship, distance) {

  // console.log( //added console.log to see each information.
  //   internship.city, "Avstånd:", distance, ('km'),
  //   "Maxavstånd:", maxDistance,
  //   "remote:", internship.remote
  // );
  return internship.remote || maxDistance === null || distance <= maxDistance;
}

// Show only the internships that pass the rule, and update the hit count.
// Work together with filterByTechnologies
function showFilteredInternships() {

  // Filter by chosen technologies
  const technologyFiltered = filterInternships(
    internships,
    chosenTechnologies
  );
 

  const technologyMatches = filterInternships(internships, chosenTechnologies);

  // Filter by internship length
  const durationMatches = filterByDuration(technologyMatches, durationSelect.value);

  // Filter by distance
  const filtered = durationMatches.filter(internship => {
    if (homeLocation === null) return true; // No city yet: show all
    const distance = distanceInKm(homeLocation, internship.location);
    return shouldShowInternship(internship, distance);
  });

    // Show results from all filters
    document.querySelector(".cardInternship").innerHTML =
    createInternshipCard(filtered);
  
  // Grabs the card element
  const cardContainer = document.querySelector(".cardInternship");

  // Listens for clicks on the internship cards
  cardContainer.addEventListener("click", (event) => {

    // Click for saving note 
    const button = event.target.closest(".saveNoteButton");

    // If not a click to save a note, continue
    if (!button) return;

    const id = button.dataset.id;
    // Gets the input from the textarea closest to the internshipNotes button
    const notesContainer = button.closest(".internshipNotes");
    const textarea = notesContainer.querySelector("textarea");
    // Grabs the text in the textarea
    const note = textarea.value;

    // Save results
    saveInternshipNote(id, note);
  });

  updateTabHitCount();
  

// These shows how the filtering effects the results of the search. 
console.log("Antal före filtrering:", internships.length);

console.log("Efter teknikfilter:", technologyMatches.length);

console.log("Efter längdfilter:", durationMatches.length);

console.log("Efter avståndsfilter:", filtered.length);
  }

// removes internships with an expired dates
expiredInternships();
renderSavedListings();
// renders the form for the users chosen city. 
// The function logDistances runs when a city has been given
renderLocationForm(logDistances);
fillDurationSelect(internships);
// Show the form for previous LIA places.
renderPreviousLIAForm();

durationSelect.value = String(store.selectedWeeks ?? "");

// Fall back to "Alla längder" if the saved option is unavailable
if (durationSelect.selectedIndex === -1) {
  durationSelect.value = "";
}

durationSelect.addEventListener("change", () => {
  saveSettings();
  showFilteredInternships();
});

const technologyCheckboxes = document.querySelectorAll(
  '.filterPanel input[type="checkbox"]'
)
for (const checkbox of technologyCheckboxes) {
  checkbox.checked = chosenTechnologies.includes(checkbox.value);
}

// Bookmark button
document.addEventListener("click", event => {
  const button = event.target.closest(".bookmarkButton");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const section = button.closest("section");
  let favoriteIds = store.favoriteIds || [];

  if (favoriteIds.includes(id)) {
    favoriteIds = favoriteIds.filter(favoriteId => favoriteId !== id);
  } else {
    favoriteIds.push(id);
  }

  store.favoriteIds = favoriteIds;
  store.save();
  renderSavedListings();
  showFilteredInternships();

  const updateButton = section.querySelector(`.bookmarkButton[data-id="${id}"]`);
  const buttonToFocus = updateButton || document.querySelector("#tabSavedListings");
  buttonToFocus.focus();
});

showFilteredInternships();

// ---------------- Save internships to local storage ------------------

function saveSettings() { // Save user settings to localStorage using store.js
  store.chosenTechnologies = chosenTechnologies;
  store.maxDistance = maxDistance;
  store.selectedWeeks = durationSelect.value;

  store.save(); // Save the store object to localStorage
  }
