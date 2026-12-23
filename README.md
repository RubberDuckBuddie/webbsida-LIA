# Liaplatser

Liaplatser is a web application designed for helping students findi LIA internships by filtering on required technologies and locations. The application is avaliable in Swedish. 

This application was developed as a group project by four students studying web development at a vocational school in Sweden.

## Features
This webpage "Liaplatser" is a site where you can:
- browse active internships for Lia-applications.
- filter internships based on required technologies.
- filter internships based on commuting distance.
- add your own internship listings under "Mina annonser".
- save interesting internships under "Favoriter".
- write personal notes on individual internship listings.

## Data Storage

The application uses localStorage to save user-specific data,
such as personal notes on internship listings.

This information is stored locally in the user's browser
and is not shared with other users.

## Project Management
We are four students working on this project while practicing Scrum and Agile ways to work. 

Our workflow includes:

A product backlog containing user stories and tasks.
Daily meetings to discuss progress and potential obstacles.
Feature branches for individual user stories and tasks.
Continuous updates to the backlog throughout development.

### Getting Started
To run the application locally:

1. Clone the repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Right-click on index.html and select "Open with Live Server".

The application uses fetch() to load JSON data.
For this reason, it should be served through a local server
rather than opened directly from the file system.

### How we use branches in this project
* **main** is our "live branch", and contains our basic skeleton (folders, initial files etcetera), as well as the live version of our product. 
* **dev** is our main developer branch. We merge feature branches to dev when we are done with a feature. 
* **feature-branches** We create one feature branch, per feature. One feature branch equals a user story, or a task based on one. Only developers working on the feature do commits to a feature branch. Feature branches are merged to dev when development of the feature is done.

### Branch Naming Convention 
Naming convention for feature-branches:
**DescriptivePhrase+Userstory/TaskNumber** 

Examples:
*ReadingInternshipsWithFetch1.1* 
*SaveDataInLocalStorage5.1*

## Tech Stack
- **HTML5:** Page structure and forms.
- **CSS3:** Styling and responsive design.
- **JavaScript:** Application logic and DOM manipulation.
- **JSON:** Internship data.
- **LocalStorage:** Saving user-specific data.
- **Live Server:** Local development environment.

### Credits
This project includes three JavaScript modules originally
created by our teacher, Thomas Frank:

- **store.js:** Provides functionality for managing data
  using localStorage.

- **formReader.js:** Reads and processes form input values.

- **distanceCalculator.js:** Calculates distances between
  geographical coordinates.

The original educational resources can be found here:
In this project we use three JavaScript files that have been created by our teacher Thomas Frank. 
- [store.js](https://fe26-kyh.lms.nodehill.se/article/smidig-anvandning-av-localstorage)
- [formReader.js](https://fe26-kyh.lms.nodehill.se/article/html-form-read-js-fe26)
- [distanceCalculator](https://fe26-kyh.lms.nodehill.se/article/fe26-arbetsmetodik-inlamning-b)
