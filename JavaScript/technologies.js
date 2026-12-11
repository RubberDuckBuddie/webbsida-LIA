// FUNCTION: collectTechnologies - collects all technologies from all internships into one big list.
export function collectTechnologies(internships) {
  const allTechnologies = [];

  for (const internship of internships) {
    for (const technology of internship.technologies) {
      allTechnologies.push(technology);
    }
  }

  return allTechnologies;
}