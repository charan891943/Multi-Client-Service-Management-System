const clientCount = document.getElementById("clientCount");

let clients = JSON.parse(localStorage.getItem("clients")) || [];

clientCount.innerText = clients.length;


// Employee Count
const employeeCount = document.getElementById("employeeCount");

let employees = JSON.parse(localStorage.getItem("employees")) || [];

employeeCount.innerText = employees.length;
// Service Count
const serviceCount = document.getElementById("serviceCount");

let services = JSON.parse(localStorage.getItem("services")) || [];

serviceCount.innerText = services.length;