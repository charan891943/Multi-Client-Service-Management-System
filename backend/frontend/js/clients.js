const addButton = document.querySelector(".clients button");
const table = document.querySelector(".clients table");

let id = 3;

let clients = JSON.parse(localStorage.getItem("clients")) || [];

addButton.addEventListener("click", () => {

    const company = prompt("Enter Company Name");
    if (!company) return;

    const owner = prompt("Enter Owner Name");
    if (!owner) return;

    const service = prompt("Enter Service Name");
    if (!service) return;

    const row = table.insertRow();

    row.innerHTML = `
        <td>${id++}</td>
        <td>${company}</td>
        <td>${owner}</td>
        <td>${service}</td>
        <td><button class="delete-btn">Delete</button></td>
    `;
    clients.push({
    company: company,
    owner: owner,
    service: service
});

localStorage.setItem("clients", JSON.stringify(clients));
});

table.addEventListener("click", function(e) {

    // Delete
if (e.target.classList.contains("delete-btn")) {
    e.target.closest("tr").remove();

    clients.pop();
    localStorage.setItem("clients", JSON.stringify(clients));
}
    // Edit
    if (e.target.classList.contains("edit-btn")) {

        const row = e.target.closest("tr");

        const company = prompt("Edit Company Name", row.cells[1].innerText);
        if (company) row.cells[1].innerText = company;

        const owner = prompt("Edit Owner Name", row.cells[2].innerText);
        if (owner) row.cells[2].innerText = owner;

        const service = prompt("Edit Service", row.cells[3].innerText);
        if (service) row.cells[3].innerText = service;
    }

});