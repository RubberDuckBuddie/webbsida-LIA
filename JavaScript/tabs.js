import { renderHitCount } from "./hitCount.js";

// Find the buttons and the sections
const tabInternship = document.querySelector("#tabInternship");
const tabPreviousLIA = document.querySelector("#tabPreviousLIA");
const internshipSection = document.querySelector("#internshipSection");
const previousLIASection = document.querySelector("#previousLIASection");
const tabSavedListings = document.querySelector("#tabSavedListings");
const savedListingsSection = document.querySelector("#savedListingsSection");


// Update the hit count to show how many cards are in the open tab
export function updateTabHitCount() {

  let activeSection;
  if (!internshipSection.hidden) {
    activeSection = internshipSection;
  } else if (!previousLIASection.hidden) {
    activeSection = previousLIASection;
  } else {
    activeSection = savedListingsSection;
  }
  const cards = activeSection.querySelectorAll(".card");
  renderHitCount(cards.length);

  // Mark the active tab.
  tabInternship.setAttribute("aria-pressed", !internshipSection.hidden);
  tabPreviousLIA.setAttribute("aria-pressed", !previousLIASection.hidden);
  tabSavedListings.setAttribute("aria-pressed",
  !savedListingsSection.hidden);
}

// Click "Annonser": show internship, hide other tabs
tabInternship.addEventListener("click", () => {
  internshipSection.hidden = false;
  previousLIASection.hidden = true;
  savedListingsSection.hidden = true;
  updateTabHitCount();
});

// Click "Tidigare LIA": show previous, hide other tabs
tabPreviousLIA.addEventListener("click", () => {
  previousLIASection.hidden = false;
  internshipSection.hidden = true;
  savedListingsSection.hidden = true;
  updateTabHitCount();
});

// Click "Sparade annonser": show saved listings.
tabSavedListings.addEventListener("click", () => {
  internshipSection.hidden = true;
  previousLIASection.hidden = true;
  savedListingsSection.hidden = false;
  updateTabHitCount();
});