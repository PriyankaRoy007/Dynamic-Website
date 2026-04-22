let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

// SAVE STUDENT
function saveStudent() {
    let name = document.getElementById("name").value;
    let enroll = document.getElementById("enroll").value;
    let marks = document.getElementById("marks").value;
    let status = document.getElementById("status").value;

    let student = {
        name,
        enroll,
        marks,
        status,
        attendance: "Absent"
    };

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    localStorage.setItem("students", JSON.stringify(students));
    window.location.href = "index.html";
}

// DISPLAY STUDENTS
function displayStudents() {
    let table = document.getElementById("studentTable");
    if (!table) return;

    table.innerHTML = "";

    students.forEach((s, index) => {
        table.innerHTML += `
        <tr>
            <td>${s.name}</td>
            <td>${s.enroll}</td>
            <td>${s.marks}</td>
            <td>${s.status}</td>
            <td>
                <button class="present" onclick="markAttendance(${index}, 'Present')">P</button>
                <button class="absent" onclick="markAttendance(${index}, 'Absent')">A</button>
            </td>
            <td>
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

// DELETE
function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

// EDIT
function editStudent(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "add.html";
}

// LOAD EDIT DATA
window.onload = function () {
    displayStudents();

    let index = localStorage.getItem("editIndex");
    if (index !== null && document.getElementById("name")) {
        let s = students[index];
        document.getElementById("name").value = s.name;
        document.getElementById("enroll").value = s.enroll;
        document.getElementById("marks").value = s.marks;
        document.getElementById("status").value = s.status;

        editIndex = index;
        localStorage.removeItem("editIndex");
    }
};

// ATTENDANCE
function markAttendance(index, status) {
    students[index].attendance = status;
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}