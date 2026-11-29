// =====================================================================
// app.js - initialisation de l'application (Leçon 12, diapo 6)
//
// Repris de frontend/cours.js du dépôt 3gb-docker du cours (point d'entrée) :
// références aux éléments du DOM, puis branchement des événements. La page
// charge ensuite les listes déroulantes et la première page de la liste.
// =====================================================================
import { attacherEvenements, chargerDonnees } from "./event.js";

document.addEventListener("DOMContentLoaded", function () {
  // Références aux éléments du DOM
  const formElements = {
    ID_JEU: document.getElementById("ID_JEU"),
    TITRE: document.getElementById("TITRE"),
    DESCRIPTION: document.getElementById("DESCRIPTION"),
    DATE_SORTIE: document.getElementById("DATE_SORTIE"),
    PRIX: document.getElementById("PRIX"),
    ID_GENRE: document.getElementById("ID_GENRE"),
    ID_CONCEPTEUR: document.getElementById("ID_CONCEPTEUR"),
    PLATEFORMES: document.getElementById("PLATEFORMES"),
  };
  const domRefs = {
    searchButton: document.getElementById("searchButton"),
    newButton: document.getElementById("newButton"),
    saveButton: document.getElementById("saveButton"),
    deleteButton: document.getElementById("deleteButton"),
    dialogSupprimer: document.getElementById("dialogSupprimer"),
    messagesDiv: document.getElementById("messages"),
    erreurTITRE: document.getElementById("erreurTITRE"),
    erreurPRIX: document.getElementById("erreurPRIX"),
    erreurGENRE: document.getElementById("erreurGENRE"),
    erreurCONCEPTEUR: document.getElementById("erreurCONCEPTEUR"),
    refreshButton: document.getElementById("refreshButton"),
    previousButton: document.getElementById("previousButton"),
    nextButton: document.getElementById("nextButton"),
    pageInfo: document.getElementById("pageInfo"),
    tbodyJeux: document.querySelector("#tableJeux tbody"),
  };
  attacherEvenements(formElements, domRefs);
  chargerDonnees();
});
