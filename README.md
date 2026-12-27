# Liaplatser

Liaplatser is a web application designed to help students find LIA internships by filtering on required technologies and locations. The application is available in Swedish.

This application was developed as a group project by four students studying web development at a vocational school in Sweden.

## Features

This webpage "Liaplatser" is a site where you can:

- browse active internships for LIA applications.
- filter internships based on required technologies.
- filter internships based on commuting distance.
- see remote internships regardless of distance.
- filter internships based on the length of the LIA period.
- save your search and filter settings.
- add your own previous LIA experiences under "Mina annonser".
- save interesting internships under "Favoriter".
- write personal notes on individual internship listings.

## Data Structure

The `data/internships.json` file contains an array of 120 internship objects.

The keys are written in English using camelCase, and the internship titles and descriptions are written in Swedish. The companies in the file are fictional.

Each internship object contains the following information:

- `id` - a unique number for each internship.
- `title` - the name of the internship position.
- `company` - the name of the company.
- `city` - the city where the internship is located.
- `location` - the geographical coordinates (`lat` and `lng`).
- `remote` - whether the internship can be done remotely.
- `technologies` - a list of technologies required by the company.
- `description` - a description of the internship.
- `weeks` - the length of the internship in weeks.
- `startDate` - the starting date of the internship.
- `applicationDeadline` - the last date to apply.
- `postedDate` - the date the listing was published.
- `contact` - the contact person's name and email address.

The original JSON file is not changed by the application.

## Data Storage

The application uses localStorage to save user-specific data, such as:

- the user's location and county.
- selected commuting distance.
- selected technologies.
- selected internship duration.
- favorite internships.
- personal notes on internship listings.
- previous LIA experiences added by the user.

This information is stored locally in the user's browser
and is not shared with other users.

The application does not use a backend or a database of its own.

## Getting Started

To run the application locally:

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click on index.html and select "Open with Live Server".

The application uses fetch() to load JSON data.
For this reason, it should be served through a local server
rather than opened directly from the file system.

## Project Management

We are four students working on this project while practicing Scrum and Agile ways to work.

Our workflow includes:

- A product backlog containing user stories and tasks.
- Daily meetings to discuss progress and potential obstacles.
- Feature branches for individual user stories and tasks.
- Continuous updates to the backlog throughout development.

### How we use branches in this project

- **main** is our "live branch", and contains our basic skeleton (folders, initial files etcetera), as well as the live version of our product.
- **dev** is our main developer branch. We merge feature branches to dev when we are done with a feature.
- **feature-branches** We create one feature branch, per feature. One feature branch equals a user story, or a task based on one. Only developers working on the feature do commits to a feature branch. Feature branches are merged to dev when development of the feature is done.

### Branch Naming Convention

Naming convention for feature-branches:

**DescriptivePhrase+Userstory/TaskNumber**

Examples:

- *ReadingInternshipsWithFetch1.1*
- *SaveDataInLocalStorage5.1*

## Tech Stack

- **HTML5:** Page structure and forms.
- **CSS3:** Styling and responsive design.
- **JavaScript:** Application logic and DOM manipulation.
- **JSON:** Internship data.
- **LocalStorage:** Saving user-specific data.
- **Live Server:** Local development environment.
- **Visual Studio Code:** Writing, editing and debugging code.
- **Git:** Tracking changes and working with branches.
- **GitHub:** Sharing code, reviewing pull requests and merging branches.
- **Trello:** Planning and tracking user stories and tasks.
- **GitHub Desktop:** Managing branches, commits, pushes and pulls.
- **Discord:** Communication, daily meetings and collaboration.
- **Open-Meteo Geocoding API:** Finding geographical coordinates based on the user's location.

## Known Issues and Limitations

- Previous LIA experiences are displayed separately under "Mina annonser" and are not included in the regular search and filters.
- There is no overview showing how often each technology is requested by companies.
- Location searches require an internet connection to the Open-Meteo Geocoding API.
- Saved user data is stored in the browser and will be lost if the localStorage is cleared.

## Credits

This project includes three JavaScript modules originally
created by our teacher, Thomas Frank:

- **store.js:** Provides functionality for managing data
  using localStorage.

- **formReader.js:** Reads and processes form input values.

- **distanceCalculator.js:** Calculates distances between
  geographical coordinates.

The original educational resources can be found here:

- [store.js](https://fe26-kyh.lms.nodehill.se/article/smidig-anvandning-av-localstorage)
- [formReader.js](https://fe26-kyh.lms.nodehill.se/article/html-form-read-js-fe26)
- [distanceCalculator](https://fe26-kyh.lms.nodehill.se/article/fe26-arbetsmetodik-inlamning-b)
