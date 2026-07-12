const addButton = document.querySelector(".clients button");
const table = document.querySelector("#employeeTable");

let id = 2;

let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Add Employee
addButton.addEventListener("click", () => {

    const name = prompt("Enter Employee Name");
    if (!name) return;

    const department = prompt("Enter Department");
    if (!department) return;

    const role = prompt("Enter Role");
    if (!role) return;

    const row = table.insertRow();

    row.innerHTML = `
        <td>${id++}</td>
        <td>${name}</td>
        <td>${department}</td>
        <td>${role}</td>
        <td>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    employees.push({
        name: name,
        department: department,
        role: role
    });

    localStorage.setItem("employees", JSON.stringify(employees));
});


// Edit & Delete
table.addEventListener("click", function(e){

    if(e.target.classList.contains("delete-btn")){

        e.target.closest("tr").remove();

        employees.pop();
        localStorage.setItem("employees", JSON.stringify(employees));
    }


    if(e.target.classList.contains("edit-btn")){

        const row = e.target.closest("tr");

        const name = prompt("Edit Employee Name", row.cells[1].innerText);
        if(name) row.cells[1].innerText = name;

        const department = prompt("Edit Department", row.cells[2].innerText);
        if(department) row.cells[2].innerText = department;

        const role = prompt("Edit Role", row.cells[3].innerText);
        if(role) row.cells[3].innerText = role;
    }

});


// Search Employee
const searchInput = document.getElementById("searchEmployee");

searchInput.addEventListener("keyup", function(){

    const value = searchInput.value.toLowerCase();
    const rows = table.getElementsByTagName("tr");

    for(let i = 1; i < rows.length; i++){

        const name = rows[i].cells[1].innerText.toLowerCase();

        if(name.includes(value)){
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }

});