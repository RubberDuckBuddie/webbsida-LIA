// ---------------- imports ------------------

import { collectTechnologies } from "./technologies.js";
import { renderLocationForm } from "./userLocationFunction.js";
import { renderHitCount } from "./hitCount.js"; // Get the function that shows the number of hits.
import { filteringByTechnologies, filterInternships } from "./fileringByTechnologies.js";
import { distanceInKm } from "./distanceCalculator.js"; // Get the function that calculates the distance between two locations.
import { renderInternshipForm } from "./addInternship.js";
import "./tabs.js";

// ---------------- imports ------------------

import store from './store.js';

// ------------------- declarations -------------------

let userLocation = store.location || 'None'; // Default location if not set in store
let chosenTechnologies = store.chosenTechnologies || []; // Default to an empty array if not set in store
let maxDistance = store.maxDistance ?? null; // Default to null if not set in store

const distanceSelect = document.querySelector("#maxDistance");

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
  console.log("Maxavståndet är nu: ", maxDistance);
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
  console.log(error);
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


// Opens and closes the filter panel when the filter button is clicked.
filterButton.addEventListener("click", () => {

  filterPanel.hidden =
    !filterPanel.hidden;

});

// Applies the selected filters when the "apply filter" button is clicked.
applyFilterButton.addEventListener("click", () => {

  const checkedBoxes =
    document.querySelectorAll(
      '.filterPanel input[type="checkbox"]:checked'
    );

  const selectedTechnologies =
    [...checkedBoxes].map(
      checkbox => checkbox.value
    );

  const filteredInternships =
    filterInternships(
      internships,
      selectedTechnologies
    );

  document.querySelector(".cardInternship").innerHTML =
    createInternshipCard(filteredInternships);

  //  Updates the hit count to show how many internships match the selected filters.
  renderHitCount(filteredInternships.length);

  // Saves the user's filtration choices to localStorage using store.js
  store.chosenTechnologies = selectedTechnologies;
  store.save(); // Save the store object to localStorage

});

// ---------------- Create internship cards ------------------

function createInternshipCard(internship) {

  return internship.map(({ title, company, city, applicationDeadline, technologies }) => `
    <article class="card">
      <h3>${title}</h3>
      <p><b>${company}</b></p>
      <p>Stad: ${city}</p>
      <p>Tekniker: ${technologies.join(', ')}</p>
      <p class="deadline">
        <span class="label">Sista ansökningsdag:</span>
        <span class="date">${applicationDeadline}</span>
      </p>
    </article>
  `).join('');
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
const allInternships = internships; 

let homeLocation = null; // The users's home location, set when a city is found.

function logDistances(cityName) {
  const city = cityName.trim().toLowerCase();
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
  for (const internship of internships) {
    // Calculate the distance between the home internship and the current internship
    const distance = distanceInKm(homeInternship.location, internship.location);
    
    // temporarily log the distance to verify it's being calculated correctly
    console.log(internship.city, Math.round(distance), "km");
  }
}
// Show the internship if its remote, if no max distance is chosen, or if it is close enough
function shouldShowInternship(internship, distance) {
  return internship.remote || maxDistance === null || distance <= maxDistance;
}
// Show only the internships that pass the rule, and update the hit count.
function showFilteredInternships() {
  const filtered = internships.filter(internship => {
    if (homeLocation === null) return true; // No city yet: show all
    const distance = distanceInKm(homeLocation, internship.location);
    return shouldShowInternship(internship, distance);
  });

  document.querySelector(".cardInternship").innerHTML = createInternshipCard(filtered);
  renderHitCount(filtered.length);
}

const newLiaButton = document.querySelector(".newLia");
const internshipForm = document.querySelector(".newInternship");

newLiaButton.addEventListener("click", () => {

  if (internshipForm.hidden) {
    renderInternshipForm();
    internshipForm.hidden = false;
  } else {
    internshipForm.hidden = true;
  }

});

expiredInternships();
renderLocationForm(logDistances);
document.querySelector(".cardInternship").innerHTML = createInternshipCard(internships);
renderHitCount(internships.length); // Show how many internships are on the page right now.

// ---------------- Save internships to local storage ------------------

function saveSettings() { // Save user settings to localStorage using store.js
  store.userLocation = userLocation;
  store.chosenTechnologies = chosenTechnologies;
  store.maxDistance = maxDistance;

  store.save(); // Save the store object to localStorage
}
