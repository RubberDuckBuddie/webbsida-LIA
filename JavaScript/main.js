import { distanceInKm } from "./distanceCalculator.js";
import { collectTechnologies } from "./technologies.js";


let internships = [];

try {
  const response = await fetch('./data/internships.json');

  if (!response.ok) {
    let html = `<h1>Kunde inte ladda annonsfilen.</h1>`;

    document.querySelector("body").innerHTML = html;
  }
  else {
    internships = await response.json();

    if (internships.length === 0) {
      let html = `<h1>Annonsfilen är tom.</h1>`;
      document.querySelector("body").innerHTML = html;
    }
  }
}
catch (error) {
  console.log(error);
  let html = `<h1>Något gick fel.</h1>`;

  document.querySelector("body").innerHTML = html;
}
console.log(internships);


function createInternshipCard(internship) {

  return internship.map(({ title, company, city, applicationDeadline, technologies }) => `
    <article class="card">
      <h3>${title}</h3>
      <p><b>${company}</b></p>
      <p>${city}</p>
      <p>Tekniker: ${technologies.join(', ')}</p>
      <p>Sista ansökningsdag:${applicationDeadline}</p>
    </article>
  `).join('');
}

function expiredInternships() {

    let today = new Date();
    today.setHours(0, 0, 0, 0); //makes the date avalible until 00.00 at midnight for the next date.

    internships = internships.filter(internship => {  //filters through the internships individualobject and only shows what is returned true.

      let deadline = new Date(internship.applicationDeadline);
      return deadline >= today; //Compares the todays date to the expiry date of the deadline
    });
}
  
expiredInternships();
document.body.innerHTML = createInternshipCard(internships);

