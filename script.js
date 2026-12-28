function creerTicket() {
    let champ = document.getElementById("probleme");
    let probleme = champ.value;

    if (probleme.trim() === "") {
        alert("Veuillez saisir un problème !");
        return;
    }

    let ticket = document.createElement("li");

    ticket.textContent = probleme;

    let bouton = document.createElement("button");
    bouton.textContent = "Supprimer";

    bouton.onclick = function () {
        ticket.remove();
    };

    ticket.appendChild(bouton);

    document.getElementById("listeTickets")
        .appendChild(ticket);

    champ.value = "";
}