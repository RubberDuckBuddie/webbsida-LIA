// ---------------- imports ------------------

import { collectTechnologies } from "./technologies.js";
import { renderLocationForm } from "./userLocationFunction.js";
import { renderHitCount } from "./hitCount.js"; // Get the function that shows the number of hits.
import { filteringByTechnologies, filterInternships } from "./fileringByTechnologies.js";

import store from './store.js';

// ------------------- declarations -------------------

let userLocation = store.location || 'None'; // Default location if not set in store
let chosenTechnologies = store.chosenTechnologies || []; // Default to an empty array if not set in store
let maxDistance = null; // Default to null if not set in store

const distanceSelect = document.querySelector("#maxDistance");

// ------------------- event listener for max distance -------------------

distanceSelect.addEventListener("change", function () {
  if (distanceSelect.value === "") {
    maxDistance = null; // Reset to null if no distance is selected
  } else {
    maxDistance = Number(distanceSelect.value);
  }

  console.log("Maxavståndet är nu: ", maxDistance);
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
      <p>Sista ansökningsdag: ${applicationDeadline}</p>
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

renderLocationForm();
expiredInternships();
document.querySelector(".cardInternship").innerHTML = createInternshipCard(internships);
renderHitCount(internships.length); // Show how many internships are on the page right now.

// ---------------- Save internships to local storage ------------------

function saveSettings() { // Save user settings to localStorage using store.js
  store.userLocation = userLocation;
  store.chosenTechnologies = chosenTechnologies;

  store.save(); // Save the store object to localStorage
}
