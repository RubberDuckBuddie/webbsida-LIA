import store from "./store.js";
import { updateTabHitCount } from "./tabs.js";
import { createDeleteButton } from "./deleteButtonForLIACards.js";

// Show saved LIA periods as cards.
export function renderPreviousLIACards() {
  const container = document.querySelector("#previousLIACards");
  container.textContent = "";

  for (const lia of store.previousLIA) {
    const card = document.createElement("article");
    card.classList.add("card");

    const title = document.createElement("h3");
    title.textContent = lia.title;

    // Show the company name.
    const company = document.createElement("p");
    company.classList.add("liaCompany");
    const companyLabel = document.createElement("strong");
    companyLabel.textContent = "Företag:";

    company.append(companyLabel, " ", lia.company);

    // Store each label and its value.
    const details = [
      { label: "Ort", value: lia.city, className: "liaCounty" },
      { label: "På distans", value: lia.remote ? "Ja" : "Nej", className: "liaRemote" },
      { label: "Tekniker", value: lia.technologies.join(", "), className: "liaTechnologies" },
      { label: "LIA-period", value: `${lia.startDate} - ${lia.endDate}`, className: "liaPeriod" }
    ];



    // Add information only if it exists.
    if (lia.description) {
      details.push({
        label: "Arbetsuppgifter och erfarenheter",
        value: lia.description,
        className: "liaDescription"
      });
    }

    if (lia.contact.name) {
      details.push({
        label: "Kontaktperson",
        value: lia.contact.name,
        className: "liaContactStart"
      });
    }

    if (lia.contact.email) {
      details.push({
        label: "E-postadress",
        value: lia.contact.email,
        href: "mailto:" + encodeURIComponent(lia.contact.email).replace("%40", "@"),
        className: lia.contact.name ? "" : "liaContactStart"
      });
    }

    card.append(title, company);

    // Show the information on the card.
    for (const detail of details) {
      const paragraph = document.createElement("p");

      // Add a class if it exists.
      if (detail.className) {
        paragraph.classList.add(detail.className);
      }
      const label = document.createElement("strong");
      label.textContent = detail.label + ":";
      // Show the email address as a link.
      if (detail.href) {
        const link = document.createElement("a");
        link.href = detail.href;
        link.textContent = detail.value;
        paragraph.append(label, " ", link);
      } else {
        paragraph.append(label, " ", detail.value);
      }
      card.append(paragraph);
    }

    // Create a delete button for the specific LIA period,
    // add it to the card and display the completed card.
    const deleteButton = createDeleteButton(lia.id);
    card.append(deleteButton);

    container.append(card);
  }

  // Hide the message when there are saved LIA periods.
  const emptyMessage =
    document.querySelector("#emptyPreviousLIAMessage");
  emptyMessage.hidden = store.previousLIA.length > 0;

  // Update the number of results.
  updateTabHitCount();
}
