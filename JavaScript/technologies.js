// FUNCTION: collectTechnologies - collects all technologies from all internships into one big list.
export function collectTechnologies(internships) {
  const allTechnologies = [];

  for (const internship of internships) {
    console.log(internship.title, internship.technologies);
  }

  return allTechnologies;
}