import { renderPreviousLIACards } from "./previousLIACards.js";

export function createDeleteButton(id) { //A function that creates a delete button.

  const deleteLIACards = document.createElement("button"); 

  deleteLIACards.classList.add("deleteLIAButton"); //Gives the button a class so it can be styled with CSS.

  deleteLIACards.textContent = "Ta bort";
  deleteLIACards.type = "button";


  // When the button is clicked, the array of previous LIA periods
  // is filtered by ID, keeping all periods whose ID does not
  // match the ID associated with the clicked button.
  // The updated array is then saved and the cards are re-rendered.
  deleteLIACards.addEventListener("click", () => { 

    store.previousLIA = store.previousLIA.filter(lia => lia.id !== id);
    store.save();

    renderPreviousLIACards();
  });

  return deleteLIACards;
}
