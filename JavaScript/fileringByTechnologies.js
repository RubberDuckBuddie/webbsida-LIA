export function filteringByTechnologies(technologies) {

  // removes duplicates from the array of technologies and 
  // returns a new array with unique values
  const uniqueTechnologies = [...new Set(technologies)];

  return `
    ${uniqueTechnologies.map(technology => `
      <label class="filterLabel">
        <input type="checkbox" value="${technology}">
        ${technology}
      </label>
    `).join('')}

    <button class="applyFilter">
      Visa resultat
    </button>

    <button type="button" class="clearFilter">
    Rensa filter
    </button>
  `;
  // type button above makes sure the button doesn't try to send any forms
}


// Shows the internships that match any of the selected technologies. 
// If no technologies are selected, it shows all internships.
export function filterInternships(
  internships,
  selectedTechnologies
) {
  if (selectedTechnologies.length === 0) {
    return internships;
  }

  return internships.filter(
    internship =>

      selectedTechnologies.some(
        technology =>

          internship.technologies.includes(
            technology
          )
      )
  );
} 