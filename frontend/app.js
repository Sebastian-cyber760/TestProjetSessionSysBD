// =====================================================================
// app.js - initialisation de l'application (Leçon 12, diapo 6)
//
// Repris de frontend/cours.js du dépôt 3gb-docker du cours (point d'entrée) :
// références aux éléments du DOM, puis branchement des événements. Les
// quatre pages, chacune dans son sous-répertoire de frontend, chargent ce même
// fichier (../app.js) :
//   - jeux/index.html : listes déroulantes, puis première page de la liste;
//   - genres/index.html, concepteurs/index.html et plateformes/index.html :
//     l'attribut data-entite de <body> désigne leur configuration dans ENTITES.
// =====================================================================
import { attacherEvenements, chargerDonnees, attacherEvenementsEntite, chargerDonneesEntite } from "./event.js";

// Ce qui change d'une page à l'autre. Les colonnes sont celles des tables GENRE,
// CONCEPTEUR et PLATEFORME, en majuscules comme dans le JSON de l'API; les clés
// sont celles du corps JSON attendu par l'API (POST et PUT).
const ENTITES = {
  genres: {
    ressource: "genres",            // /api/genres
    champId: "ID_GENRE",            // identifiant : colonne du JSON et id du champ de recherche
    cleId: "id_genre",              // identifiant dans la réponse d'un POST
    champs: [                       // id du champ (colonne), clé de l'API, message si obligatoire et vide
      { id: "NOM_GENRE", cle: "nom_genre", messageVide: "Le nom du genre est obligatoire." },
      { id: "DESCRIPTION", cle: "description" },
    ],
    colonnes: ["ID_GENRE", "NOM_GENRE", "DESCRIPTION"],
    messages: {
      charge: "Genre chargé", introuvable: "Genre introuvable", cree: "Genre créé avec succès",
      modifie: "Genre modifié avec succès", supprime: "Genre supprimé", aucun: "Aucun genre disponible",
    },
  },
  concepteurs: {
    ressource: "concepteurs",       // /api/concepteurs
    champId: "ID_CONCEPTEUR",
    cleId: "id_concepteur",
    champs: [
      { id: "NOM_CONCEPTEUR", cle: "nom_concepteur", messageVide: "Le nom du concepteur est obligatoire." },
      { id: "PAYS", cle: "pays" },
    ],
    colonnes: ["ID_CONCEPTEUR", "NOM_CONCEPTEUR", "PAYS"],
    messages: {
      charge: "Concepteur chargé", introuvable: "Concepteur introuvable", cree: "Concepteur créé avec succès",
      modifie: "Concepteur modifié avec succès", supprime: "Concepteur supprimé", aucun: "Aucun concepteur disponible",
    },
  },
  plateformes: {
    ressource: "plateformes",       // /api/plateformes
    champId: "ID_PLATEFORME",
    cleId: "id_plateforme",
    champs: [
      { id: "NOM_PLATEFORME", cle: "nom_plateforme", messageVide: "Le nom de la plateforme est obligatoire." },
    ],
    colonnes: ["ID_PLATEFORME", "NOM_PLATEFORME"],
    messages: {
      charge: "Plateforme chargée", introuvable: "Plateforme introuvable", cree: "Plateforme créée avec succès",
      modifie: "Plateforme modifiée avec succès", supprime: "Plateforme supprimée", aucun: "Aucune plateforme disponible",
    },
  },
};

document.addEventListener("DOMContentLoaded", function () {
  const entite = ENTITES[document.body.dataset.entite];
  if (entite) {
    initialiserPageEntite(entite);
  } else {
    initialiserPageJeux();
  }
});

// Page des jeux (jeux/index.html)
function initialiserPageJeux() {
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
}

// Pages des genres, des concepteurs et des plateformes
function initialiserPageEntite(entite) {
  // Références aux éléments du DOM : chaque champ, et son message d'erreur
  // (null pour un champ facultatif, qui n'en a pas)
  for (const champ of entite.champs) {
    champ.element = document.getElementById(champ.id);
    champ.erreur = document.getElementById("erreur" + champ.id);
  }
  const references = {
    champRecherche: document.getElementById(entite.champId),
    searchButton: document.getElementById("searchButton"),
    newButton: document.getElementById("newButton"),
    saveButton: document.getElementById("saveButton"),
    deleteButton: document.getElementById("deleteButton"),
    dialogSupprimer: document.getElementById("dialogSupprimer"),
    messagesDiv: document.getElementById("messages"),
    refreshButton: document.getElementById("refreshButton"),
    previousButton: document.getElementById("previousButton"),
    nextButton: document.getElementById("nextButton"),
    pageInfo: document.getElementById("pageInfo"),
    tbodyListe: document.querySelector("#tableListe tbody"),
  };
  attacherEvenementsEntite(entite, references);
  chargerDonneesEntite();
}
