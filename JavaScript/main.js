let internships = [];

try {
  const response = await fetch('internships.json');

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

  return internship.map(({ title, company, city, applicationDeadline }) => `
    <article class="card">
      <h3>${title}</h3>
      <p><b>${company}</b></p>
      <p>${city}</p>
      <p>Sista ansökningsdag:${applicationDeadline}</p>
    </article>
  `).join('');
}

document.body.innerHTML = createInternshipCard(internships);