const express = require("express");
const app = express();

const { clients } = require("./data");

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Multi Client Service");
});

// Get All Clients
app.get("/clients", (req, res) => {
    res.json(clients);
});

// Add New Client
app.post("/clients", (req, res) => {
    const client = {
        id: clients.length + 1,
        companyName: req.body.companyName,
        ownerName: req.body.ownerName,
        service: req.body.service
    };

    clients.push(client);

    res.status(201).json({
        message: "Client Added Successfully",
        client
    });
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});