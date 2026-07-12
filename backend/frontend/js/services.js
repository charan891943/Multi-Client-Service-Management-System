const addButton = document.querySelector(".clients button");
const table = document.querySelector("#serviceTable");

let id = 2;
let services = JSON.parse(localStorage.getItem("services")) || [];

// Add Service
addButton.addEventListener("click", () => {

    const name = prompt("Enter Service Name");
    if (!name) return;

    const description = prompt("Enter Service Description");
    if (!description) return;

    const row = table.insertRow();

    row.innerHTML = `
        <td>${id++}</td>
        <td>${name}</td>
        <td>${description}</td>
        <td>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;
    services.push({
    name: name,
    description: description
});

localStorage.setItem("services", JSON.stringify(services));
});


// Edit & Delete
table.addEventListener("click", function(e){

    if(e.target.classList.contains("delete-btn")){
        e.target.closest("tr").remove();
    }

    if(e.target.classList.contains("edit-btn")){

        const row = e.target.closest("tr");

        const name = prompt("Edit Service Name", row.cells[1].innerText);
        if(name) row.cells[1].innerText = name;

        const description = prompt("Edit Description", row.cells[2].innerText);
        if(description) row.cells[2].innerText = description;
    }

});