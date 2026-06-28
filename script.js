const students = [
    {name: "Ronaldo", age: 41, grade: "A+", id: "CR7"},
    {name: "Messi", age: 36, grade: "A+", id: "LM10"},
    {name: "Neymar", age: 30, grade: "A", id: "NM11"},
    {name: "Mbappe", age: 25, grade: "A", id: "KM7"},
    {name: "Salah", age: 31, grade: "A", id: "MS11"},
    {name: "Kante", age: 32, grade: "B+", id: "NK7"},
    {name: "De Bruyne", age: 32, grade: "A", id: "KD17"},
    {name: "Lewandowski", age: 35, grade: "A", id: "RL9"},
    {name: "Modric", age: 38, grade: "A", id: "LM10"},
    {name: "Benzema", age: 36, grade: "A", id: "KB9"},
    {name: "Haaland", age: 23, grade: "A", id: "EH9"},
    {name: "De Gea", age: 32, grade: "B+", id: "DD1"}
];

function displayAllStudents() {
    const output = document.getElementById("output");
    output.innerHTML = "";
    
    students.forEach(student => {
        const studentInfo = `Name: ${student.name}, Age: ${student.age}, Grade: ${student.grade}, ID: ${student.id}`;
        const studentElement = document.createElement("p");
        studentElement.textContent = studentInfo;
        output.appendChild(studentElement);
    });
}

function showStatistics() {
    const output = document.getElementById("output");
    output.innerHTML = "";
    
    const countElement = document.createElement("h3");
    countElement.textContent = "Total Students: " + students.length;
    output.appendChild(countElement);
    
    const avgAge = students.reduce((sum, s) => sum + s.age, 0) / students.length;
    const ageElement = document.createElement("p");
    ageElement.textContent = "Average Age of Students: " + avgAge.toFixed(1);
    output.appendChild(ageElement);
}