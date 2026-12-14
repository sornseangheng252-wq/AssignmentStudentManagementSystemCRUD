let students = [
  { id: "ST001", name: "Dara", age: 20, gender: "Male" },
  { id: "ST002", name: "Maly", age: 21, gender: "Female" },
  { id: "ST003", name: "Sok", age: 22, gender: "Male" },
  { id: "ST004", name: "Sreymom", age: 19, gender: "Female" },
  { id: "ST005", name: "Vicheka", age: 23, gender: "Male" },
  { id: "ST006", name: "Sophea", age: 20, gender: "Female" },
  { id: "ST007", name: "Borey", age: 21, gender: "Male" },
  { id: "ST008", name: "Chanmony", age: 18, gender: "Female" },
  { id: "ST009", name: "Rithy", age: 22, gender: "Male" },
  { id: "ST010", name: "Dalin", age: 19, gender: "Female" },
];

let editIndex=-1;

function displayStudents() {
  let table = document.getElementById("studentTable");

  table.innerHTML = "";

  students.forEach(function (student, index) {
    table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.age}</td>
                <td>${student.gender}</td>

                <td>
                    <div class="d-flex gap-2">

                        <button class="btn btn-warning btn-sm"
                            onclick="editStudent(${index})">
                            <i class="bi bi-pencil-square"></i>
                            Edit
                        </button>

                        <button class="btn btn-danger btn-sm"
                            onclick="deleteStudent(${index})">
                           <i class="bi bi-trash"></i>
                            Delete
                        </button>

                    </div>
                </td>
            </tr>
        `;
  });
}

displayStudents();

//add student

document.getElementById("addStudentBtn").addEventListener("click", function () {
  let id = document.getElementById("studentId").value.trim();
  let name = document.getElementById("studentName").value.trim();
  let age = document.getElementById("studentAge").value.trim();
  let gender = document.getElementById("studentGender").value.trim();

  if (id === "" || name === "" || age === "" || gender === "") {
    alert("Please fill in all the field");
    return;
  }
    if (isNaN(Number(age)) || Number(age) <= 0) {
        alert("Please enter a valid age!");
        return;
    }

  if (editIndex === -1) {
    // Create new student

    let newStudent = {
      id: id,
      name: name,
      age: Number(age),
      gender:gender,
    };

    //add student to array

    students.push(newStudent);

    //refresh
    displayStudents();
  } else {
    // Update

    students[editIndex].id = id;
    students[editIndex].name = name;
    students[editIndex].age = age;
    students[editIndex].gender = gender;

    alert("Student Update successfully...!");
    editIndex = -1;

    document.getElementById("addStudentBtn").innerText = "Add Student";
  }
  displayStudents();

  // clear
  document.getElementById("studentId").value = "";
  document.getElementById("studentName").value = "";
  document.getElementById("studentAge").value = "";
  document.getElementById("studentGender").value = "";
});

// Delete student

function deleteStudent(index) {
  let confirmDelete = confirm("Are you sure you wanna delete this student ?");
  if (confirmDelete) {
    // remove student from array
    students.splice(index, 1);

    displayStudents();

    alert("Student delete successfully..!");
  }
}

// Edit
function editStudent(index) {
  //Get student

  let student = students[index];
  // put into fields

  document.getElementById("studentId").value = student.id;
  document.getElementById("studentName").value = student.name;
  document.getElementById("studentAge").value = student.age;
  document.getElementById("studentGender").value = student.gender;

  //store

  editIndex = index;

  document.getElementById("addStudentBtn").innerText = "Update Student";
}
