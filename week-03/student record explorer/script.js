// Student Record Explorer - JavaScript Experiment Lab
// Demonstrates functions, arrays, strings, objects and browser file handling.

const sampleStudents = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 },
  { id: 3, name: "Meena", subject: "English", mark: 76 },
  { id: 4, name: "Arun", subject: "Physics", mark: 68 }
];

let students = [...sampleStudents];
let nextId = 5;

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");

// FUNCTIONS: reusable blocks for grading and summary calculations.
function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}

function getAverage(records) {
  if (records.length === 0) return 0;
  return records.reduce((total, student) => total + student.mark, 0) / records.length;
}

function getHighest(records) {
  if (records.length === 0) return null;
  return records.reduce((highest, student) =>
    student.mark > highest.mark ? student : highest
  );
}

// ARRAYS: forEach() displays records; filter() searches records.
function renderStudents(records = students) {
  studentTable.innerHTML = "";

  records.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.id}</td>
      <td class="student-name"></td>
      <td class="subject-name"></td>
      <td>${student.mark}</td>
      <td><span class="grade">${getGrade(student.mark)}</span></td>
      <td><button class="delete-btn" data-id="${student.id}">Delete</button></td>
    `;
    // textContent safely displays user-entered text.
    row.querySelector(".student-name").textContent = student.name;
    row.querySelector(".subject-name").textContent = student.subject;
    studentTable.appendChild(row);
  });

  document.getElementById("emptyMessage").classList.toggle("hidden", records.length !== 0);
  document.getElementById("recordCount").textContent = `Showing ${records.length} record(s)`;
  updateSummary();
}

function updateSummary() {
  document.getElementById("totalCount").textContent = students.length;
  document.getElementById("averageMark").textContent = getAverage(students).toFixed(1);
  const highest = getHighest(students);
  document.getElementById("highestMark").textContent = highest ? highest.mark : "0";
  document.getElementById("highestName").textContent = highest ? highest.name : "No records yet";
}

// ADD: create a student object and push() it into the array.
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const subject = document.getElementById("studentSubject").value.trim();
  const mark = Number(document.getElementById("studentMark").value);

  if (!name || !subject || !Number.isFinite(mark) || mark < 0 || mark > 100) {
    document.getElementById("formMessage").textContent = "Enter valid details and a mark from 0 to 100.";
    return;
  }

  students.push({ id: nextId++, name, subject, mark });
  studentForm.reset();
  document.getElementById("formMessage").textContent = "Student added successfully.";
  renderStudents();
});

// STRINGS: trim(), toLowerCase() and includes() are used for searching.
searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.trim().toLowerCase();
  const found = students.filter((student) =>
    student.name.toLowerCase().includes(searchText) ||
    student.subject.toLowerCase().includes(searchText)
  );
  renderStudents(found);
});

// DELETE: filter() creates a new array without the selected student.
studentTable.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;
  const id = Number(event.target.dataset.id);
  students = students.filter((student) => student.id !== id);
  renderStudents(searchInput.value ? getFilteredStudents() : students);
});

function getFilteredStudents() {
  const searchText = searchInput.value.trim().toLowerCase();
  return students.filter((student) =>
    student.name.toLowerCase().includes(searchText) ||
    student.subject.toLowerCase().includes(searchText)
  );
}

// FILE HANDLING: JSON.stringify() and Blob export records as a file.
document.getElementById("exportBtn").addEventListener("click", () => {
  const jsonText = JSON.stringify(students, null, 2);
  const blob = new Blob([jsonText], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "student-records.json";
  link.click();
  URL.revokeObjectURL(url);
  document.getElementById("fileMessage").textContent = "JSON file exported successfully.";
});

// Import only a file explicitly selected by the user and validate its records.
document.getElementById("importFile").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    const records = JSON.parse(text);
    const valid = Array.isArray(records) && records.every((student) =>
      student && typeof student.name === "string" &&
      typeof student.subject === "string" &&
      Number.isFinite(Number(student.mark)) &&
      Number(student.mark) >= 0 && Number(student.mark) <= 100
    );

    if (!valid) throw new Error("Invalid student data");
    students = records.map((student, index) => ({
      id: Number.isInteger(student.id) ? student.id : index + 1,
      name: student.name.trim(),
      subject: student.subject.trim(),
      mark: Number(student.mark)
    })).filter((student) => student.name && student.subject);

    nextId = students.reduce((max, student) => Math.max(max, student.id), 0) + 1;
    searchInput.value = "";
    renderStudents();
    document.getElementById("fileMessage").textContent = "JSON file imported successfully.";
  } catch (error) {
    document.getElementById("fileMessage").textContent =
      "Could not import file. Please select a valid student-record JSON file.";
  } finally {
    event.target.value = "";
  }
});

// RESET: restore the original sample array.
document.getElementById("resetBtn").addEventListener("click", () => {
  students = sampleStudents.map((student) => ({ ...student }));
  nextId = Math.max(...students.map((student) => student.id)) + 1;
  searchInput.value = "";
  studentForm.reset();
  document.getElementById("formMessage").textContent = "";
  document.getElementById("fileMessage").textContent = "Sample data restored.";
  renderStudents();
});

renderStudents();
