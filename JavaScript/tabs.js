import { renderHitCount } from "./hitCount.js"; 

// Find the buttons and the sections
const tabInternship = document.querySelector("#tabInternship");
const tabPreviousLIA = document.querySelector("#tabPreviousLIA");
const internshipSection = document.querySelector("#internshipSection");
const previousLIASection = document.querySelector("#previousLIASection");
const tabSavedListings = document.querySelector("#tabSavedListings");
const saveListingSection = document.querySelector("#saveListingSection");

// Update the hit count to show how many cards are in the open tab
export function updateTabHitCount() {

  let activeSection = internshipSection;
if (!saveListingSection.hidden) {
  activeSection = saveListingSection;
} else if (!previousLIASection.hidden) {
  activeSection = previousLIASection;
}
  const cards = activeSection.querySelectorAll(".card");
  renderHitCount(cards.length);
}

// Click "Annonser": show internship, hide other tabs
tabInternship.addEventListener("click", () => {
  internshipSection.hidden = false;
  previousLIASection.hidden = true;
  saveListingSection.hidden = true;
  updateTabHitCount();
});

// Click "Tidigare LIA": show previous, hide other tabs
tabPreviousLIA.addEventListener("click", () => {
  previousLIASection.hidden = false;
  internshipSection.hidden = true;
  saveListingSection.hidden = true;
  updateTabHitCount();
});

// Click "Sparade annonser": show saveListing (bookmark), hide other tabs
tabSavedListings.addEventListener("click", () => {
  saveListingSection.hidden = false;
  previousLIASection.hidden = true;
  internshipSection.hidden = true;
  updateTabHitCount();
});
