export function renderInternshipForm() {

  let html = `<form class="newLiaForm"> <h2>Tipsa om en LIA-plats</h2>

      <label>Titel:
        <input type="text" name="title" required>
      </label>

      <label>Företagets namn:
        <input type="text" name="company" required>
      </label>

      <label>Stad:
        <input type="text" name="city" required>
      </label>

      <label>Det är på distans:
        <input type="checkbox" name="remote">
      </label>

      <label>Teknologier: <h5>(Om flera teknologier används, separera dem med kommatecken)</h5>
        <input type="text" name="technologies">
      </label>

      <label>Beskrivning:
        <textarea name="description" required></textarea>
      </label>

      <label>Antal veckor:
        <input type="number" name="weeks" min="1">
      </label>

      <label>Startdatum:
        <input type="date" name="startDate">
      </label>

      <label>Sista ansökningsdag:
        <input type="date" name="applicationDeadline">
      </label>

      <label>Kontaktpersonens namn:
        <input type="text" name="contactName">
      </label>

      <label>Kontaktpersonens E-postadress:
        <input type="email" name="contactEmail">
      </label>

      <button type="submit">Skicka tips</button>

      <button type="button" class="closeLiaForm">Stäng</button>
   </form>`;

  document.querySelector(".newInternship").innerHTML = html;

  const closeButton = document.querySelector(".closeLiaForm");

  closeButton.addEventListener("click", () => {
    document.querySelector(".newInternship").hidden = true;
  });
}