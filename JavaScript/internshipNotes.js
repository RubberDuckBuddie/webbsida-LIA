// Saves a note on the internship card
export function saveInternshipNote(id, note) {
  // Fetch saved notes, convert them to JSON, if there are none create an empty object
  const savedNotes = JSON.parse(localStorage.getItem("internshipNotes")) ?? {};

  // Add or update the note for this internship ID. Remove if string is empty
  if (note.trim() !== "") {
    savedNotes[id] = note;
  }
  else {
    delete savedNotes[id];
  }

  // Save the updated object in LocalStorage
  localStorage.setItem("internshipNotes", JSON.stringify(savedNotes));
};

// Used to display already saved messages
export function getInternshipNotes() {
  // Fetches the already saved notes from LocalStorage, if there are any, 
  // otherwise creates an empty object
  const savedNotes = JSON.parse(localStorage.getItem("internshipNotes")) ?? {};

  // Sends the fetched information to where it is called
  return savedNotes;
}