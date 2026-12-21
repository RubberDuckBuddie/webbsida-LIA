import { renderHitCount } from "./hitCount.js"; 

// Find the buttons and the sections
const tabInternship = document.querySelector("#tabInternship");
const tabPreviousLIA = document.querySelector("#tabPreviousLIA");
const internshipSection = document.querySelector("#internshipSection");
const previousLIASection = document.querySelector("#previousLIASection");
const savedListingsSection = document.querySelector("#tabSavedListings");


// Update the hit count to show how many cards are in the open tab
export function updateTabHitCount() {

  let activeSection;
if (internshipSection.hidden) {
  activeSection = previousLIASection;
} else {
  activeSection = internshipSection;
}
  const cards = activeSection.querySelectorAll(".card");
  renderHitCount(cards.length);
}

// Click "Annonser": show internship, hide previous
tabInternship.addEventListener("click", () => {
  internshipSection.hidden = false;
  previousLIASection.hidden = true;
  updateTabHitCount();
});

// Click "Tidigare LIA": show previous, hide internship
tabPreviousLIA.addEventListener("click", () => {
  previousLIASection.hidden = false;
  internshipSection.hidden = true;
  updateTabHitCount();
});
