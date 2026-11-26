const STORAGE_KEY = "elevi";

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const groupInput = document.getElementById("group");
const emailInput = document.getElementById("email");
const errorMessage = document.getElementById("errorMessage");
const formTitle = document.getElementById("formTitle");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");
const searchInput = document.getElementById("searchInput");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");
const deleteAllButton = document.getElementById("deleteAllButton");

let students = loadStudents();
let editingId = null;

function loadStudents() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveStudents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function escapeHtml(text) {
  const element = document.createElement("div");
  element.textContent = text;
  return element.innerHTML;
}

function createCard(student) {
  return `
    <div class="col-12 col-md-6">
      <div class="card student-card h-100 shadow-sm">
        <div class="card-body">
          <h3 class="card-title h5">${escapeHtml(student.name)}</h3>
          <p class="card-text mb-1"><strong>Vârsta:</strong> ${student.age} ani</p>
          <p class="card-text mb-1"><strong>Grupa / Clasa:</strong> ${escapeHtml(student.group)}</p>
          <p class="card-text"><strong>E-mail:</strong> ${escapeHtml(student.email)}</p>
        </div>
        <div class="card-footer bg-white d-flex justify-content-end gap-2">
          <button type="button" class="btn btn-warning btn-sm" data-action="edit" data-id="${student.id}">Editează</button>
          <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${student.id}">Șterge</button>
        </div>
      </div>
    </div>
  `;
}

function renderStudents() {
  const searchText = searchInput.value.trim().toLowerCase();
  const filteredStudents = students.filter(student => student.name.toLowerCase().includes(searchText));

  studentCount.textContent = students.length;
  deleteAllButton.disabled = students.length === 0;

  if (filteredStudents.length === 0) {
    const message = students.length === 0 ? "Nu există elevi înregistrați" : "Nu a fost găsit niciun elev";
    studentList.innerHTML = `<div class="col-12"><div class="alert alert-info text-center mb-0">${message}</div></div>`;
    return;
  }

  studentList.innerHTML = filteredStudents.map(createCard).join("");
}

function validateStudent(student) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!student.name || !student.age || !student.group || !student.email) {
    return "Completați corect toate câmpurile.";
  }

  const age = Number(student.age);

  if (!Number.isInteger(age) || age <= 0) {
    return "Vârsta trebuie să fie un număr întreg pozitiv.";
  }

  if (!emailPattern.test(student.email)) {
    return "Introduceți o adresă de e-mail validă.";
  }

  return "";
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.toggle("d-none", !message);
}

function resetForm() {
  form.reset();
  editingId = null;
  formTitle.textContent = "Adaugă un elev";
  submitButton.textContent = "Adaugă elev";
  cancelButton.classList.add("d-none");
  showError("");
}

function startEdit(id) {
  const student = students.find(item => item.id === id);

  if (!student) {
    return;
  }

  editingId = id;
  nameInput.value = student.name;
  ageInput.value = student.age;
  groupInput.value = student.group;
  emailInput.value = student.email;
  formTitle.textContent = "Editează elevul";
  submitButton.textContent = "Salvează modificările";
  cancelButton.classList.remove("d-none");
  showError("");
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  nameInput.focus({ preventScroll: true });
}

function deleteStudent(id) {
  students = students.filter(student => student.id !== id);
  saveStudents();

  if (editingId === id) {
    resetForm();
  }

  renderStudents();
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const formData = {
    name: nameInput.value.trim(),
    age: ageInput.value.trim(),
    group: groupInput.value.trim(),
    email: emailInput.value.trim()
  };

  const error = validateStudent(formData);

  if (error) {
    showError(error);
    return;
  }

  formData.age = Number(formData.age);

  if (editingId === null) {
    students.push({ id: Date.now(), ...formData });
  } else {
    students = students.map(student =>
      student.id === editingId ? { id: editingId, ...formData } : student
    );
  }

  saveStudents();
  resetForm();
  renderStudents();
});

studentList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);

  if (button.dataset.action === "delete") {
    deleteStudent(id);
  } else {
    startEdit(id);
  }
});

deleteAllButton.addEventListener("click", () => {
  if (confirm("Sigur doriți să ștergeți toți elevii?")) {
    students = [];
    saveStudents();
    resetForm();
    renderStudents();
  }
});

cancelButton.addEventListener("click", resetForm);

searchInput.addEventListener("input", renderStudents);

renderStudents();
