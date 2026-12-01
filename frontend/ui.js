// =====================================================================
// ui.js - affichage et manipulation de l'interface (Leçon 12, diapo 29)
//
// Repris de frontend/ui.js du dépôt 3gb-docker du cours. Ce module ne
// communique pas avec le backend : il affiche les messages, les erreurs
// de validation et le dialogue de confirmation, et remplit les champs.
// Ajouts pour le jeu : listes déroulantes et tableau de la liste, créés
// avec createElement (Leçon 12, diapo 9). Ajouts pour les pages des genres,
// des concepteurs et des plateformes : le formulaire et le tableau, d'après
// la configuration de l'entité (app.js).
// =====================================================================

// Compte à rebours en cours : un nouveau message remplace le précédent
let minuterie = null;

export function afficherMessageAvecCompteARebours(messagesDiv, message, temps, estErreur = false, initialiserFormulaire) {
  clearInterval(minuterie);
  messagesDiv.style.color = estErreur ? "red" : "green";
  let compteur = temps;
  messagesDiv.textContent = message + " " + compteur + "..";
  minuterie = setInterval(function () {
    compteur--;
    if (compteur < 0) {
      clearInterval(minuterie);
      messagesDiv.textContent = "";
      if (!estErreur && typeof initialiserFormulaire === "function") {
        initialiserFormulaire();
      }
    } else {
      messagesDiv.textContent = message + " " + compteur + "..";
    }
  }, 1000);
}

export function afficherErreur(spanErreur, message) {
  spanErreur.textContent = message;
}

export function afficherConfirmationDialog(dialog) {
  // Touche Échap : le dialogue se ferme sans nouvelle valeur de retour. On
  // vide donc l'ancienne valeur, pour ne jamais supprimer sans confirmation.
  dialog.returnValue = "";
  dialog.showModal();
}

export function cacherConfirmationDialog(dialog) {
  dialog.close();
}

export function initialiserChamps(formElements) {
  // Ne pas vider ID_JEU ici car il est dans la section recherche
  formElements.TITRE.value = "";
  formElements.DESCRIPTION.value = "";
  formElements.DATE_SORTIE.value = "";
  formElements.PRIX.value = "";
  formElements.ID_GENRE.value = "";
  formElements.ID_CONCEPTEUR.value = "";
  formElements.PLATEFORMES.value = "";
}

// Remplit le formulaire avec un jeu reçu de l'API (clés en majuscules)
export function remplirChamps(formElements, jeu) {
  formElements.TITRE.value = jeu.TITRE ?? "";
  formElements.DESCRIPTION.value = jeu.DESCRIPTION ?? "";
  formElements.DATE_SORTIE.value = formaterDate(jeu.DATE_SORTIE);
  formElements.PRIX.value = jeu.PRIX ?? "";
  formElements.ID_GENRE.value = jeu.ID_GENRE ?? "";
  formElements.ID_CONCEPTEUR.value = jeu.ID_CONCEPTEUR ?? "";
  formElements.PLATEFORMES.value = jeu.PLATEFORMES.length > 0 ? jeu.PLATEFORMES.join(", ") : "Aucune plateforme";
}

// Options d'une liste déroulante : une option vide, puis une par élément
export function remplirListeDeroulante(select, elements, champId, champNom, texteVide) {
  select.innerHTML = "";
  const optionVide = document.createElement("option");
  optionVide.value = "";
  optionVide.textContent = texteVide;
  select.appendChild(optionVide);
  for (const element of elements) {
    const option = document.createElement("option");
    option.value = element[champId];
    option.textContent = element[champNom];
    select.appendChild(option);
  }
}

// Lignes du tableau de la liste; un clic sur une ligne affiche le jeu
export function afficherJeux(tbody, jeux, choisirJeu) {
  if (jeux.length === 0) {
    afficherMessageTableau(tbody, "Aucun jeu disponible", false);
    return;
  }
  tbody.innerHTML = "";
  for (const jeu of jeux) {
    const ligne = document.createElement("tr");
    ligne.className = "cliquable";
    ligne.title = "Afficher ce jeu dans le formulaire";
    const valeurs = [jeu.ID_JEU, jeu.TITRE, jeu.NOM_GENRE, jeu.NOM_CONCEPTEUR,
                     formaterDate(jeu.DATE_SORTIE), formaterPrix(jeu.PRIX)];
    for (const valeur of valeurs) {
      const cellule = document.createElement("td");
      cellule.textContent = valeur ?? "";
      ligne.appendChild(cellule);
    }
    ligne.addEventListener("click", () => choisirJeu(jeu.ID_JEU));
    tbody.appendChild(ligne);
  }
}

// Une seule ligne dans le tableau : liste vide ou erreur. nbColonnes : nombre
// de colonnes du tableau (6 pour la liste des jeux).
export function afficherMessageTableau(tbody, message, estErreur, nbColonnes = 6) {
  tbody.innerHTML = "";
  const ligne = document.createElement("tr");
  const cellule = document.createElement("td");
  cellule.colSpan = nbColonnes;
  cellule.textContent = message;
  cellule.style.color = estErreur ? "red" : "";
  ligne.appendChild(cellule);
  tbody.appendChild(ligne);
}

// ---------------------------------------------------------------------
// Pages des genres, des concepteurs et des plateformes : chaque champ de la
// configuration (app.js) connaît son élément (element) et sa colonne (id).
// ---------------------------------------------------------------------

// Vide les champs du formulaire (pas le champ de recherche)
export function initialiserChampsEntite(champs) {
  for (const champ of champs) {
    champ.element.value = "";
  }
}

// Remplit le formulaire avec une rangée reçue de l'API (clés en majuscules)
export function remplirChampsEntite(champs, rangee) {
  for (const champ of champs) {
    champ.element.value = rangee[champ.id] ?? "";
  }
}

// Lignes du tableau, une cellule par colonne; un clic sur une ligne affiche
// la rangée dans le formulaire
export function afficherListe(tbody, rangees, colonnes, champId, choisir, texteVide) {
  if (rangees.length === 0) {
    afficherMessageTableau(tbody, texteVide, false, colonnes.length);
    return;
  }
  tbody.innerHTML = "";
  for (const rangee of rangees) {
    const ligne = document.createElement("tr");
    ligne.className = "cliquable";
    ligne.title = "Afficher dans le formulaire";
    for (const colonne of colonnes) {
      const cellule = document.createElement("td");
      cellule.textContent = rangee[colonne] ?? "";
      ligne.appendChild(cellule);
    }
    ligne.addEventListener("click", () => choisir(rangee[champId]));
    tbody.appendChild(ligne);
  }
}

// Oracle envoie une date au format ISO (ex. 2013-09-17T00:00:00);
// le champ date et le tableau utilisent AAAA-MM-JJ.
function formaterDate(valeur) {
  return valeur ? String(valeur).slice(0, 10) : "";
}

function formaterPrix(valeur) {
  return valeur === null || valeur === undefined ? "" : Number(valeur).toFixed(2).replace(".", ",") + " $";
}
