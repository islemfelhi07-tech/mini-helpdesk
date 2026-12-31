async function envoyerTicket(probleme, priorite) {
    try {
        const reponse = await fetch("/tickets", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                titre: probleme,
                priorite: priorite
            })
        });

        if (!reponse.ok) {
            throw new Error("Erreur serveur");
        }

        return await reponse.json();
    } catch (erreur) {
        console.error(erreur);
        alert("Impossible d'envoyer le ticket.");
        return null;
    }
}
async function creerTicket(texte = null, resolu = false, ancienneDate = null, anciennePriorite = null, id = null) {
    
    let champ = document.getElementById("probleme");
    let probleme = (texte === null ? champ.value : texte).trim();
    let priorite = texte === null
    ? document.getElementById("priorite").value
    : (anciennePriorite || "faible");

    if (probleme.trim() === "") {
        alert("Veuillez saisir un problème !");
        return;
    }
    if (texte === null) {
    const ticketServeur = await envoyerTicket(probleme, priorite);

    if (!ticketServeur) {
        return;
    }

    id = ticketServeur.id;
}




    let ticket = document.createElement("li");
    ticket.classList.add("ticket");

    let date = ancienneDate || new Date().toLocaleString("fr-FR");

    ticket.dataset.probleme = probleme;
    ticket.dataset.date = date;
    ticket.dataset.priorite = priorite;
   if (id != null) {
    ticket.dataset.id = id;
}

    let titre = document.createElement("h3");
    titre.textContent = probleme;

    let dateTicket = document.createElement("small");
    dateTicket.textContent = date;

    let statut = document.createElement("span");
    statut.classList.add("statut");
    statut.textContent = "En attente";
    let badgePriorite = document.createElement("span");
    badgePriorite.classList.add("priorite", priorite);
    badgePriorite.textContent = priorite;

    let bouton = document.createElement("button");
    bouton.textContent = "Supprimer";
    bouton.classList.add("btn-supprimer");

bouton.onclick = function () {
    if (confirm("Voulez-vous vraiment supprimer ce ticket ?")) {
        ticket.remove();
        mettreAJour();
    }
};

    let boutonResoudre = document.createElement("button");
    boutonResoudre.textContent = "Résoudre";
    boutonResoudre.classList.add("btn-resoudre");

   boutonResoudre.onclick = function () {
    statut.textContent = "Résolu";
    ticket.classList.add("resolu");
    boutonResoudre.style.display = "none";
    mettreAJour();
};
let boutonModifier = document.createElement("button");
boutonModifier.textContent = "Modifier";
boutonModifier.classList.add("btn-modifier");
boutonModifier.onclick = function () {
let nouveauTexte = prompt("Modifier le problème :", titre.textContent);
if (nouveauTexte === "") {
    alert("Le titre ne peut pas être vide.");
    return;
}

if (nouveauTexte !== "") {
    if (nouveauTexte.length > 100) {
        alert("Le titre ne doit pas dépasser 100 caractères.");
        return;
    }

    titre.textContent = nouveauTexte;
    ticket.dataset.probleme = nouveauTexte;
    mettreAJour();
}
};

if (resolu) {
    statut.textContent = "Résolu";
    ticket.classList.add("resolu");
    boutonResoudre.style.display = "none";
}

    let actions = document.createElement("div");
    actions.classList.add("actions");
    actions.appendChild(boutonModifier);
    actions.appendChild(boutonResoudre);
    actions.appendChild(bouton);

    ticket.appendChild(titre);
    ticket.appendChild(dateTicket);
    ticket.appendChild(statut);
    ticket.appendChild(badgePriorite);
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
                id: ticket.dataset.id || null,
                probleme: ticket.dataset.probleme,
                resolu: ticket.classList.contains("resolu"),
                date: ticket.dataset.date,
                priorite: ticket.dataset.priorite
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
    creerTicket(
        ticket.probleme,
        ticket.resolu,
        ticket.date,
        ticket.priorite,
        ticket.id
    );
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
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
}

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});
async function chargerTickets() {
    const reponse = await fetch("/tickets");
    const ticketsServeur = await reponse.json();

    ticketsServeur.forEach(function(ticket) {
        const ticketExistant = Array.from(
            document.querySelectorAll("#listeTickets .ticket")
        ).find(function(element) {
            return element.dataset.id === String(ticket.id);
        });

        if (!ticketExistant) {
            creerTicket(
                ticket.titre,
                ticket.statut === "Résolu",
                null,
                ticket.priorite.toLowerCase(),
                ticket.id
            );
        }
    });

    sauvegarderTickets();
}

chargerTickets();