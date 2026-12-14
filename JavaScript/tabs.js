// Find the buttons and the sections
const tabInternship = document.querySelector("#tabInternship");
const tabPreviousLIA = document.querySelector("#tabPreviousLIA");
const internshipSection = document.querySelector("#internshipSection");
const previousLIASection = document.querySelector("#previousLIASection");

// Click "Annonser": show internship, hide previous
tabInternship.addEventListener("click", () => {
  internshipSection.hidden = false;
  previousLIASection.hidden = true;
});

// Click "Tidigare LIA": show previous, hide internship
tabPreviousLIA.addEventListener("click", () => {
  previousLIASection.hidden = false;
  internshipSection.hidden = true;
});
