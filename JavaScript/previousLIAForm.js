import { formReader } from "./formReader.js";

// Create the form for previous LIA places.
export function renderPreviousLIAForm() {

  let html = `
    <form class="previousLIAForm">
      <label>Annonsens rubrik:
        <input type="text" name="title" required>
        </label>

      <label>Företagets namn:
        <input type="text" name="company" required>
      </label>

      <label>Ort:
        <input type="text" name="city" required>
      </label>

      <label>På distans:
        <select name="remote">
          <option value="false">Nej</option>
          <option value="true">Ja</option>
        </select>

      </label>
      <label>Tekniker som användes:
        <input type="text" name="technologies" required>
      </label>

      <label>Sista ansökningsdag:
        <input type="date" name="applicationDeadline" required>
        </label>
      <label>Startdatum:
        <input type="date" name="startDate" required>
      </label>

      <label>Antal veckor:
        <input type="number" name="weeks" min="1">
      </label>

      <button type="submit">Spara</button>
    </form>
  `;

  // Show the form on the page.
  document.querySelector(".previousLIAFormContainer").innerHTML = html;

  // Read the form when the user clicks Save.
  document.querySelector(".previousLIAForm").addEventListener("submit", formReader((formData) => {
    
    // Convert technologies from a string to an array.
    formData.technologies = formData.technologies.split(",");

    // Remove extra spaces from each technology.
    for (let i = 0; i < formData.technologies.length; i++) {
    formData.technologies[i] = formData.technologies[i].trim();
    }

    // Remove empty technologies.
    formData.technologies = formData.technologies.filter(technology => technology !== "");
    
    // Convert remote from a string to a boolean.
    formData.remote = formData.remote === "true";

    // Convert weeks from a string to a number.
    if (formData.weeks !== "") {
      formData.weeks = Number(formData.weeks);
    } else {
      formData.weeks = null;
    }

    // Show the data in the console.
    console.log(formData);
  }));
}