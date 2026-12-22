import { formReader } from "./formReader.js";
import store from "./store.js";
import { renderPreviousLIACards } from "./previousLIACards.js";


// Create the form for previous LIA places.
export function renderPreviousLIAForm() {
  // Use saved LIA periods or start with an empty list.
  store.previousLIA = store.previousLIA || [];

  // Loop through the saved LIA periods and assign
  // a unique ID to each period that does not already have one.
  for (const lia of store.previousLIA) {
    if (!lia.id) {
      lia.id = crypto.randomUUID();
    }
  }
  // Save the updated array to localStorage.
  store.save();
  renderPreviousLIACards();
  // Create the form for completed LIA periods.
  // Input patterns require at least one letter or number.
  // Double backslashes are needed because the HTML is inside a JavaScript template literal.
  const html = /* HTML */ `
    <form class="previousLIAForm">
      <label
        >Roll eller inriktning:
        <input type="text" name="title" required pattern=".*[\\p{L}\\p{N}].*" />
      </label>

      <label
        >Företagets namn:
        <input
          type="text"
          name="company"
          required
          pattern=".*[\\p{L}\\p{N}].*"
        />
      </label>

      <label
        >Ort:
        <input type="text" name="city" required pattern=".*[\\p{L}\\p{N}].*" />
      </label>

      <label
        >På distans:
        <select name="remote">
          <option value="false">Nej</option>
          <option value="true">Ja</option>
        </select>
      </label>

      <label
        >Tekniker som användes (separera med kommatecken):
        <input
          type="text"
          name="technologies"
          placeholder="HTML, CSS, JavaScript"
          required
          pattern=".*[\\p{L}\\p{N}].*"
        />
      </label>

      <label
        >Startdatum:
        <input type="date" name="startDate" required />
      </label>

      <label
        >Slutdatum:
        <input type="date" name="endDate" required />
      </label>

      <label
        >Arbetsuppgifter och erfarenheter (frivilligt):
        <textarea name="description" rows="4"></textarea>
      </label>

      <label
        >Handledare eller kontaktperson (frivilligt):
        <input type="text" name="contactName" />
      </label>

      <label
        >E-postadress (frivilligt):
        <input type="email" name="contactEmail" />
      </label>
      <button type="submit">Spara</button>
    </form>
  `;

  // Add the form to its container.
  const formContainer =
    document.querySelector(".previousLIAFormContainer");
  formContainer.innerHTML = html;

  // Open and close the form when the button is clicked.
  const toggleButton =
    document.querySelector("#togglePreviousLIAForm");

  toggleButton.addEventListener("click", () => {
    formContainer.hidden = !formContainer.hidden;

    // Tell screen readers if the form is open or closed.
    toggleButton.setAttribute("aria-expanded", !formContainer.hidden);

    // Change the button text when the form opens or closes.
    if (formContainer.hidden) {
      toggleButton.textContent = "Lägg till tidigare LIA";
    } else {
      toggleButton.textContent = "Stäng formuläret";
    }
  });

  // Find the form and its date fields.
  const form = document.querySelector(".previousLIAForm");
  const startDate = form.querySelector('input[name="startDate"]');
  const endDate = form.querySelector('input[name="endDate"]');
  // Format today's date as YYYY-MM-DD.
  // Get today's date.
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${year}-${month}-${day}`;
  // Completed LIA periods cannot have future dates.
  // Prevent future dates.
  startDate.max = today;
  endDate.max = today;
  // Set the earliest allowed end date.
  startDate.addEventListener("change", () => {
    endDate.min = startDate.value;
  });

  // Read the form when the user clicks Save.
  form.addEventListener(
    "submit",
    formReader((formData) => {
      // Convert technologies from a string to an array.
      formData.technologies = formData.technologies.split(",");

      // Remove extra spaces from each technology.
      for (let i = 0; i < formData.technologies.length; i++) {
        formData.technologies[i] = formData.technologies[i].trim();
      }

      // Remove empty technologies.
      formData.technologies = formData.technologies.filter(
        (technology) => technology !== "",
      );
      // Remove extra spaces from required text fields.
      formData.title = formData.title.trim();
      formData.company = formData.company.trim();
      formData.city = formData.city.trim();

      // Convert remote from a string to a boolean.
      formData.remote = formData.remote === "true";

      // Collect contact information in an object.
      formData.contact = {
        name: formData.contactName,
        email: formData.contactEmail,
      };
      // Remove the separate contact properties to avoid duplicates.
      delete formData.contactName;
      delete formData.contactEmail;

      //Generate a unique ID fpr the lia card.
      formData.id = crypto.randomUUID();

      // Add the LIA period to the list and save it.
      store.previousLIA.push(formData);
      store.save();
      renderPreviousLIACards();
    }),
  );
}
