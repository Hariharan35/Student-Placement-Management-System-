const API = "http://localhost:3000";
let editingId = null;

const addUpdateBtn = document.getElementById("addUpdateBtn");
const clearBtn = document.getElementById("clearBtn");

// Add or Update student
addUpdateBtn.addEventListener("click", () => {
    const data = {
        name: document.getElementById("name").value,
        department: document.getElementById("dept").value,
        company: document.getElementById("company").value,
        salary: document.getElementById("salary").value
    };

    if (!data.name || !data.department || !data.company || !data.salary) {
        alert("Please fill all fields!");
        return;
    }

    if(editingId){
        fetch(`${API}/update/${editingId}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        }).then(() => {
            loadStudents();
            clearFields();
        });
    } else {
        fetch(API + "/add", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        }).then(() => {
            loadStudents();
            clearFields();
        });
    }
});

// Clear fields
clearBtn.addEventListener("click", clearFields);

// Load students
function loadStudents() {
    fetch(API + "/students")
    .then(res => res.json())
    .then(data => {
        let output = "";
        data.forEach(s => {
            output += `
            <tr>
                <td data-label="Name">${s.name}</td>
                <td data-label="Dept">${s.department}</td>
                <td data-label="Company">${s.company}</td>
                <td data-label="Salary">${s.salary}</td>
                <td data-label="Action">
                    <button onclick="editStudent('${s._id}')">Edit</button>
                    <button onclick="deleteStudent('${s._id}')" style="background-color:#dc3545;">Delete</button>
                </td>
            </tr>`;
        });
        document.getElementById("tableBody").innerHTML = output;
    });
}

// Delete student
function deleteStudent(id) {
    if(confirm("Are you sure to delete this student?")){
        fetch(`${API}/delete/${id}`, { method: "DELETE" })
        .then(() => loadStudents());
    }
}

// Edit student
function editStudent(id) {
    fetch(`${API}/students`)
    .then(res => res.json())
    .then(data => {
        const s = data.find(st => st._id === id);
        if(s){
            document.getElementById("name").value = s.name;
            document.getElementById("dept").value = s.department;
            document.getElementById("company").value = s.company;
            document.getElementById("salary").value = s.salary;
            editingId = id;
        }
    });
}

// Clear inputs
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("company").value = "";
    document.getElementById("salary").value = "";
    editingId = null;
}

// Load data on page load
loadStudents();