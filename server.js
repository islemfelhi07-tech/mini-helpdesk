const express = require("express");

const app = express();
let nouveauxTickets = [];
app.use(express.static("."));
app.use(express.json());

app.get("/", function (req, res) {
    res.send("Bonjour depuis le serveur Mini-Helpdesk !");
});
app.get("/tickets", function (req, res) {
   res.json(nouveauxTickets);
});
app.post("/tickets", function (req, res) {
    const ticket = {
        id: nouveauxTickets.length + 1,
        titre: req.body.titre,
        priorite: req.body.priorite
    };

    nouveauxTickets.push(ticket);

    res.status(201).json(ticket);
});
app.listen(3000, function () {
    console.log("Serveur démarré sur le port 3000");
});