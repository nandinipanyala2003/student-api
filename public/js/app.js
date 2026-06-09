const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Load Students
async function loadStudents() {
  const response = await fetch("/students");
  const result = await response.json();

  studentList.innerHTML = "";

  result.data.forEach((student) => {
    studentList.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>
          <button
            class="delete-btn"
            onclick="deleteStudent(${student.id})"
          >
            Delete
          </button>
        </td>
      </tr>
    `;
  });
}

// Add Student
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const course = document.getElementById("course").value;

  await fetch("/students", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      age,
      course,
    }),
  });

  form.reset();

  loadStudents();
});

// Delete Student
async function deleteStudent(id) {
  await fetch(`/students/${id}`, {
    method: "DELETE",
  });

  loadStudents();
}

loadStudents();