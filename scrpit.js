// Data Structure 
let students = [];
let nextId = 1;

// Adding a student 
function addStudent() {
    const nameInput = document.getElementById('studentName');
    const gradeInput = document.getElementById('studentGrade');
    
    const name = nameInput.value.trim();
    const grade = parseFloat(gradeInput.value);

    if (name === "" || isNaN(grade)) {
        alert("Enter a valid name and grade.");
        return;
    }

    students.push({ id: nextId++, name, grade });
    
    nameInput.value = "";
    gradeInput.value = "";
    filterAndDisplay(); // Updates list automatically 
}

// Displaying students with Search & Filter logic 
function filterAndDisplay() {
    const listBody = document.getElementById('studentList');
    const searchVal = document.getElementById('searchName').value.toLowerCase();
    const minGrade = parseFloat(document.getElementById('filterGrade').value) || 0;

    listBody.innerHTML = "";

    // Filter logic
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(searchVal) && s.grade >= minGrade
    );

    filtered.forEach(student => {
        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="btn-edit" onclick="updateStudentGrade(${student.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                </td>
            </tr>
        `;
        listBody.innerHTML += row;
    });
}

// Deleting a student 
function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    filterAndDisplay();
}

// Updating a student grade 
function updateStudentGrade(id) {
    const newGrade = prompt("Enter the new grade:");
    if (newGrade !== null && !isNaN(parseFloat(newGrade))) {
        const student = students.find(s => s.id === id);
        if (student) {
            student.grade = parseFloat(newGrade);
            filterAndDisplay();
        }
    }
}

// Calculating the class average 
function calculateAverage() {
    if (students.length === 0) return showResult("No students registered.");
    
    const avg = students.reduce((sum, s) => sum + s.grade, 0) / students.length;
    showResult(`Class Average: ${avg.toFixed(2)}`);
}

// Finding the top student 
function findTopStudent() {
    if (students.length === 0) return showResult("No students registered.");
    
    const top = students.reduce((prev, curr) => (prev.grade > curr.grade) ? prev : curr);
    showResult(`Top Student: ${top.name} (${top.grade})`);
}

function showResult(msg) {
    document.getElementById('analyticsResult').innerText = msg;
}