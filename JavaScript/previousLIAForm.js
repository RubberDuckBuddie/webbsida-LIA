import { formReader } from "./formReader.js";

// Create the form for previous LIA places.
export function renderPreviousLIAForm() {

  let html = `
    <form class="previousLIAForm">
      <label>Företagets namn:
        <input type="text" name="company" required>
      </label>

      <label>Tekniker som användes:
        <input type="text" name="technologies" required>
      </label>

      <label>Startdatum:
        <input type="date" name="startDate" required>
      </label>

      <label>Slutdatum:
        <input type="date" name="endDate" required>
      </label>

      <button type="submit">Spara</button>
    </form>
  `;

  // Show the form on the page.
  document.querySelector(".previousLIAFormContainer").innerHTML = html;

  // Find the date fields.
  const startDate = document.querySelector('input[name="startDate"]');
  const endDate = document.querySelector('input[name="endDate"]');
  
  // Set the earliest allowed end date.
  startDate.addEventListener("change", () => {
    endDate.min = startDate.value;
  });

  // Read the form when the user clicks Save.
  document.querySelector(".previousLIAForm").addEventListener("submit", formReader((formData) => {
    
    // COnvert technologies from a string to an array.
    formData.technologies = formData.technologies.split(",");

    // Remove extra spaces from each technology.
    for (let i = 0; i < formData.technologies.length; i++) {
    formData.technologies[i] = formData.technologies[i].trim();
    }

    // Remove empty technologies.
    formData.technologies = formData.technologies.filter(technology => technology !== "");
    
    // Show the data in the console.
    console.log(formData);
  }));
}