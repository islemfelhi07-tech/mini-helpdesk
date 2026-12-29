function creerTicket(texte = null, resolu = false, ancienneDate = null) {
    let champ = document.getElementById("probleme");
    let probleme = texte === null ? champ.value : texte;

    if (probleme.trim() === "") {
        alert("Veuillez saisir un problème !");
        return;
    }

    let ticket = document.createElement("li");
    ticket.classList.add("ticket");

    let date = ancienneDate || new Date().toLocaleString("fr-FR");

    ticket.dataset.probleme = probleme;
    ticket.dataset.date = date;

    let titre = document.createElement("h3");
    titre.textContent = probleme;

    let dateTicket = document.createElement("small");
    dateTicket.textContent = date;

    let statut = document.createElement("span");
    statut.classList.add("statut");
    statut.textContent = "En attente";

    let bouton = document.createElement("button");
    bouton.textContent = "Supprimer";
    bouton.classList.add("btn-supprimer");

    bouton.onclick = function () {
        ticket.remove();
        mettreAJour();
    };

    let boutonResoudre = document.createElement("button");
    boutonResoudre.textContent = "Résoudre";
    boutonResoudre.classList.add("btn-resoudre");

    boutonResoudre.onclick = function () {
        statut.textContent = "Résolu";
        ticket.classList.add("resolu");
        mettreAJour();
    };

    if (resolu) {
        statut.textContent = "Résolu";
        ticket.classList.add("resolu");
    }

    let actions = document.createElement("div");
    actions.classList.add("actions");

    actions.appendChild(boutonResoudre);
    actions.appendChild(bouton);

    ticket.appendChild(titre);
    ticket.appendChild(dateTicket);
    ticket.appendChild(statut);
    ticket.appendChild(actions);

    document.getElementById("listeTickets").appendChild(ticket);

    champ.value = "";
    mettreAJour();
}
function actualiserCompteur() {

    let nombre = document.getElementById("listeTickets").children.length;
    document.getElementById("compteur").textContent =
        "Nombre de tickets : " + nombre;
}
function compterResolus() {
    let nombre = document.querySelectorAll(".resolu").length;

    document.getElementById("compteurResolus").textContent =
        "Tickets résolus : " + nombre;
}
function compterAttente() {
    let total = document.getElementById("listeTickets").children.length;
    let resolus = document.querySelectorAll(".resolu").length;

    document.getElementById("compteurAttente").textContent =
        "Tickets en attente : " + (total - resolus);
}
function sauvegarderTickets() {
    let tickets = [];

    document.querySelectorAll("#listeTickets li")
        .forEach(function (ticket) {
            tickets.push({
                probleme: ticket.dataset.probleme,
                resolu: ticket.classList.contains("resolu"),
                date: ticket.dataset.date
            });
        });

    localStorage.setItem("tickets", JSON.stringify(tickets));
}

function mettreAJour() {
    actualiserCompteur();
    compterResolus();
    compterAttente();
    sauvegarderTickets();
}

let ticketsSauvegardes =
    JSON.parse(localStorage.getItem("tickets") || "[]");

ticketsSauvegardes.forEach(function (ticket) {
    creerTicket(ticket.probleme, ticket.resolu, ticket.date);
});
function filtrerTickets(filtre) {
    let tickets = document.querySelectorAll("#listeTickets li");

    tickets.forEach(function(ticket) {
        if (filtre === "tous") {
            ticket.style.display = "";
        } else if (filtre === "attente") {
            ticket.style.display =
                ticket.classList.contains("resolu") ? "none" : "";
        } else if (filtre === "resolus") {
            ticket.style.display =
                ticket.classList.contains("resolu") ? "" : "none";
        }
    });
}
function rechercherTickets() {
    let recherche = document
        .getElementById("recherche")
        .value.toLowerCase();

    let tickets = document.querySelectorAll("#listeTickets li");

    tickets.forEach(function(ticket) {
        let texte = ticket.dataset.probleme.toLowerCase();

        ticket.style.display =
            texte.includes(recherche) ? "" : "none";
    });
}