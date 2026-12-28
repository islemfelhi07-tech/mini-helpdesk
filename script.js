function creerTicket() {
    let champ = document.getElementById("probleme");
    let probleme = champ.value;

    if (probleme.trim() === "") {
        alert("Veuillez saisir un problème !");
        return;
    }

    let ticket = document.createElement("li");

    ticket.textContent = probleme;
    let statut = document.createElement("span");
    statut.textContent = " - En attente";
    ticket.appendChild(statut);

    let bouton = document.createElement("button");
    bouton.textContent = "Supprimer";

    bouton.onclick = function () {
        ticket.remove();
    };
    let boutonResoudre = document.createElement("button");
    boutonResoudre.textContent = "Résoudre";

    boutonResoudre.onclick = function() {
    statut.textContent = " - Résolu";
    statut.style.color = "green";
    };

    ticket.appendChild(boutonResoudre);
    ticket.appendChild(bouton);

    document.getElementById("listeTickets")
        .appendChild(ticket);

    champ.value = "";
}