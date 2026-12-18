export function fillDurationSelect(internships) {

  // Find the dropdown and start with an empty list of durations.
  const durationSelect = document.querySelector("#durationSelect");
  const durations = [];

  // Collect each positive whole number of weeks once.
  for (const internship of internships) {
    const weeks = internship.weeks;

    if (Number.isInteger(weeks) && weeks > 0 && !durations.includes(weeks)) {
      durations.push(weeks);
    }
  }

  // Sort the durations as numbers from shortest to longest.
  durations.sort((first, second) => first - second);

  // Add an option for each duration, with a value and a visible label.
  for (const weeks of durations) {
    const option = document.createElement("option");
    option.value = String(weeks);
    option.textContent = `${weeks} veckor`;
    durationSelect.appendChild(option);
  }
}

export function filterByDuration(internships, selectedWeeks) {
  // "ALla längder" has en empty value
  if (selectedWeeks === "") {
    return internships;
  }

  const weeks = Number(selectedWeeks);

  return internships.filter(internship => internship.weeks === weeks);
}