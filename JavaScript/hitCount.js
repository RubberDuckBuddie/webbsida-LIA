// FUNCTION: renderHitCount - shows how many internships are on the page.
export function renderHitCount(numberOfHits) {
  document.querySelector(".hitCount").innerHTML = `Antal träffar: ${numberOfHits}`;
}