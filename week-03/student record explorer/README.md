# Student Record Explorer

A browser-based JavaScript application created for the **JavaScript Experiment Lab** practical.

## Aim
To design and implement a browser-based application demonstrating JavaScript functions, arrays, strings, objects and file handling through student-record management.

## Features
- Add student records with name, subject and mark.
- Search by student name or subject.
- Delete student records.
- Calculate total students, average mark and highest mark.
- Assign grades based on marks.
- Export records as a JSON file.
- Import and validate a previously exported JSON file.
- Reset the sample student data.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Browser File API, JSON and Blob

## Project Structure
```text
javascript-experiment-lab/
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

## Run Locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html` or open it in a modern browser.
4. No server, database, Node.js installation or external library is required.

## Publish Using GitHub Pages
1. Create a GitHub repository named `javascript-experiment-lab`.
2. Upload all four project files to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select the `main` branch and `/(root)` folder, then save.
6. Wait for deployment. The website URL will follow this pattern:
   `https://YOUR-USERNAME.github.io/javascript-experiment-lab/`

## Concepts Demonstrated
- **Functions:** `getGrade()`, `getAverage()`, `getHighest()`, `renderStudents()`.
- **Arrays:** `push()`, `forEach()`, `filter()`, `reduce()`.
- **Strings:** `trim()`, `toLowerCase()`, `includes()`.
- **Objects:** each student is stored as an object with `id`, `name`, `subject` and `mark`.
- **File handling:** `JSON.stringify()`, `JSON.parse()`, `file.text()` and `Blob`.

## Conclusion
The experiment demonstrates the practical use of JavaScript functions, arrays, strings and objects in a browser-based application, together with JSON file import and export. GitHub Pages can make the project accessible online without a backend server.
