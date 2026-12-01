// =====================================================================
// event.js - gestion des événements et coordination (Leçon 12, diapo 30)
//
// Repris de frontend/events.js du dépôt 3gb-docker du cours : même logique
// (rechercher, nouveau, enregistrer = POST ou PUT, supprimer après
// confirmation). Adapté à la table JEU et aux réponses de notre API :
//   - lecture : une page { limite, debut, taille, resultats: [...] };
//   - { id_jeu } après POST, { id_jeu, nbre_rangees } après PUT, 204 après DELETE;
//   - en cas d'erreur, le message de l'API est affiché (api.js).
// Ajouts : les listes déroulantes des genres et des concepteurs, et la
// liste paginée des jeux (CU-03). La deuxième partie du fichier sert aux
// pages des genres, des concepteurs et des plateformes.
// =====================================================================
import {
  rechercherJeu, insererJeu, modifierJeu, supprimerJeu, listerJeux, listerTout, lireMessageErreur,
  rechercher, inserer, modifier, supprimer, listerPage,
} from "./api.js";
import {
  afficherMessageAvecCompteARebours, afficherErreur, afficherConfirmationDialog, initialiserChamps,
  remplirChamps, remplirListeDeroulante, afficherJeux, afficherMessageTableau,
  initialiserChampsEntite, remplirChampsEntite, afficherListe,
} from "./ui.js";

// Rangées par page dans les listes (5 : valeur par défaut de l'API)
const LIMITE_PAGE = 5;

let formElements;      // champs du formulaire (reçus de app.js)
let domRefs;           // boutons, dialogue et zones de messages (reçus de app.js)
let currentId = null;  // jeu affiché; null = création d'un nouveau jeu
let debutPage = 0;     // position de la page affichée dans la liste

export function attacherEvenements(champs, references) {
  formElements = champs;
  domRefs = references;
  const { searchButton, newButton, saveButton, deleteButton, dialogSupprimer,
          refreshButton, previousButton, nextButton } = domRefs;

  // --- Gestion de la Recherche ---
  searchButton.addEventListener("click", executerRecherche);
  formElements.ID_JEU.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      executerRecherche();
    }
  });

  // --- Gestion du « Nouveau jeu » ---
  newButton.addEventListener("click", nouveauJeu);

  // --- Gestion de l'Enregistrement (Create / Update) ---
  saveButton.addEventListener("click", enregistrerJeu);

  // --- Gestion de la Suppression ---
  deleteButton.addEventListener("click", function () {
    if (currentId) {
      afficherConfirmationDialog(dialogSupprimer);
    }
  });
  dialogSupprimer.addEventListener("close", function () {
    if (dialogSupprimer.returnValue === "oui") {
      supprimerJeuAffiche();
    }
  });

  // --- Gestion de la liste ---
  refreshButton.addEventListener("click", () => chargerJeux(debutPage));
  previousButton.addEventListener("click", () => chargerJeux(Math.max(0, debutPage - LIMITE_PAGE)));
  nextButton.addEventListener("click", () => chargerJeux(debutPage + LIMITE_PAGE));
}

// Données affichées au démarrage : listes déroulantes, puis la première page
export async function chargerDonnees() {
  await chargerListesDeroulantes();
  await chargerJeux(0);
}

async function executerRecherche() {
  const { messagesDiv, deleteButton } = domRefs;
  const id_jeu = formElements.ID_JEU.value.trim();
  if (!/^\d+$/.test(id_jeu) || Number(id_jeu) < 1) {
    afficherMessageAvecCompteARebours(messagesDiv, "Veuillez entrer un ID valide (entier positif)", 3, true);
    return;
  }
  effacerErreurs();

  try {
    const page = await rechercherJeu(id_jeu);
    const jeu = page.resultats[0];
    if (jeu) {
      // Remplir le formulaire et mettre à jour l'état
      remplirChamps(formElements, jeu);
      currentId = jeu.ID_JEU;
      deleteButton.disabled = false; // On peut supprimer un jeu existant
      afficherMessageAvecCompteARebours(messagesDiv, "Jeu chargé", 2, false);
    } else {
      oublierJeu();
      afficherMessageAvecCompteARebours(messagesDiv, "Jeu introuvable", 3, true);
    }
  } catch (e) {
    console.error(e);
    oublierJeu();
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 3, true);
  }
}

function nouveauJeu() {
  const { messagesDiv } = domRefs;
  effacerErreurs();
  oublierJeu();
  // L'ID est généré par Oracle à l'insertion : on vide le champ de recherche
  formElements.ID_JEU.value = "";
  formElements.TITRE.focus();
  afficherMessageAvecCompteARebours(messagesDiv, "Prêt pour la création", 2, false);
}

async function enregistrerJeu() {
  const { messagesDiv, deleteButton } = domRefs;
  const jeuData = lireFormulaire();
  if (!jeuData) return; // une donnée est invalide : le message est sous le champ

  try {
    if (currentId) {
      // --- MODE UPDATE ---
      await modifierJeu(currentId, jeuData);
      afficherMessageAvecCompteARebours(messagesDiv, "Jeu modifié avec succès", 3, false);
    } else {
      // --- MODE CREATE ---
      const resultat = await insererJeu(jeuData);
      currentId = resultat.id_jeu;
      formElements.ID_JEU.value = currentId; // Afficher le nouvel ID
      deleteButton.disabled = false;
      afficherMessageAvecCompteARebours(messagesDiv, "Jeu créé avec succès", 3, false);
    }
    chargerJeux(debutPage); // la liste montre le changement
  } catch (e) {
    console.error(e);
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 5, true);
  }
}

async function supprimerJeuAffiche() {
  const { messagesDiv } = domRefs;
  try {
    await supprimerJeu(currentId);
    afficherMessageAvecCompteARebours(messagesDiv, "Jeu supprimé", 3, false);
    oublierJeu();
    formElements.ID_JEU.value = "";
    chargerJeux(debutPage);
  } catch (e) {
    console.error(e);
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 5, true);
  }
}

// Validation de la forme des données avant l'envoi, comme le contrôle des
// crédits de la page cours. Retourne le corps JSON, ou null si une donnée est
// invalide. Les règles d'affaires restent vérifiées par le PL/SQL.
function lireFormulaire() {
  const { erreurTITRE, erreurPRIX, erreurGENRE, erreurCONCEPTEUR } = domRefs;
  effacerErreurs();
  let valide = true;

  const titre = formElements.TITRE.value.trim();
  if (titre === "") {
    afficherErreur(erreurTITRE, "Le titre est obligatoire.");
    valide = false;
  }
  const saisiePRIX = formElements.PRIX.value.trim().replace(",", ".");
  if (saisiePRIX === "" || isNaN(saisiePRIX) || Number(saisiePRIX) < 0) {
    afficherErreur(erreurPRIX, "Veuillez saisir un prix valide (nombre positif ou nul).");
    valide = false;
  }
  if (formElements.ID_GENRE.value === "") {
    afficherErreur(erreurGENRE, "Veuillez choisir un genre.");
    valide = false;
  }
  if (formElements.ID_CONCEPTEUR.value === "") {
    afficherErreur(erreurCONCEPTEUR, "Veuillez choisir un concepteur.");
    valide = false;
  }
  if (!valide) return null;

  return {
    titre: titre,
    description: formElements.DESCRIPTION.value.trim() || null,
    date_sortie: formElements.DATE_SORTIE.value || null,
    prix: Number(saisiePRIX),
    genre_id_genre: Number(formElements.ID_GENRE.value),
    concepteur_id_concepteur: Number(formElements.ID_CONCEPTEUR.value),
  };
}

function effacerErreurs() {
  const { erreurTITRE, erreurPRIX, erreurGENRE, erreurCONCEPTEUR } = domRefs;
  for (const spanErreur of [erreurTITRE, erreurPRIX, erreurGENRE, erreurCONCEPTEUR]) {
    afficherErreur(spanErreur, "");
  }
}

// Vide le formulaire : plus aucun jeu affiché (création possible)
function oublierJeu() {
  initialiserChamps(formElements);
  currentId = null;
  domRefs.deleteButton.disabled = true;
}

async function chargerListesDeroulantes() {
  const { messagesDiv } = domRefs;
  try {
    const [genres, concepteurs] = await Promise.all([listerTout("genres"), listerTout("concepteurs")]);
    remplirListeDeroulante(formElements.ID_GENRE, genres, "ID_GENRE", "NOM_GENRE", "-- Choisir un genre --");
    remplirListeDeroulante(formElements.ID_CONCEPTEUR, concepteurs, "ID_CONCEPTEUR", "NOM_CONCEPTEUR", "-- Choisir un concepteur --");
  } catch (e) {
    console.error(e);
    remplirListeDeroulante(formElements.ID_GENRE, [], "ID_GENRE", "NOM_GENRE", "Genres non disponibles");
    remplirListeDeroulante(formElements.ID_CONCEPTEUR, [], "ID_CONCEPTEUR", "NOM_CONCEPTEUR", "Concepteurs non disponibles");
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 5, true);
  }
}

async function chargerJeux(debut) {
  const { tbodyJeux, previousButton, nextButton, pageInfo } = domRefs;
  try {
    const page = await listerJeux(debut, LIMITE_PAGE);
    if (page.resultats.length === 0 && debut > 0) {
      // La dernière page est devenue vide (suppression) : page précédente
      return chargerJeux(Math.max(0, debut - LIMITE_PAGE));
    }
    debutPage = debut;
    afficherJeux(tbodyJeux, page.resultats, choisirJeu);
    pageInfo.textContent = "Page " + (debut / LIMITE_PAGE + 1);
    previousButton.disabled = debut === 0;
    nextButton.disabled = page.resultats.length < LIMITE_PAGE;
  } catch (e) {
    console.error(e);
    afficherMessageTableau(tbodyJeux, await lireMessageErreur(e), true);
    previousButton.disabled = true;
    nextButton.disabled = true;
  }
}

// Clic sur une ligne de la liste : même traitement qu'une recherche
function choisirJeu(id_jeu) {
  formElements.ID_JEU.value = id_jeu;
  executerRecherche();
}

// =====================================================================
// Pages des genres, des concepteurs et des plateformes (genres/index.html,
// concepteurs/index.html et plateformes/index.html). Même déroulement que la
// page des jeux : rechercher, nouveau, enregistrer (POST ou PUT), supprimer
// après confirmation et liste paginée. Ce qui change d'une entité à l'autre
// vient de sa configuration (app.js) : ressource de l'API, identifiant, champs
// du formulaire, colonnes de la liste et messages.
// =====================================================================
let entite;            // configuration de l'entité de la page (reçue de app.js)
let refs;              // boutons, dialogue et zones de messages (reçus de app.js)
let idAffiche = null;  // rangée affichée; null = création d'une nouvelle rangée
let debutListe = 0;    // position de la page affichée dans la liste

export function attacherEvenementsEntite(configuration, references) {
  entite = configuration;
  refs = references;
  const { champRecherche, searchButton, newButton, saveButton, deleteButton, dialogSupprimer,
          refreshButton, previousButton, nextButton } = refs;

  // --- Gestion de la Recherche ---
  searchButton.addEventListener("click", rechercherEntite);
  champRecherche.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      rechercherEntite();
    }
  });

  // --- Gestion du « Nouveau » ---
  newButton.addEventListener("click", nouvelleEntite);

  // --- Gestion de l'Enregistrement (Create / Update) ---
  saveButton.addEventListener("click", enregistrerEntite);

  // --- Gestion de la Suppression ---
  deleteButton.addEventListener("click", function () {
    if (idAffiche) {
      afficherConfirmationDialog(dialogSupprimer);
    }
  });
  dialogSupprimer.addEventListener("close", function () {
    if (dialogSupprimer.returnValue === "oui") {
      supprimerEntiteAffichee();
    }
  });

  // --- Gestion de la liste ---
  refreshButton.addEventListener("click", () => chargerListe(debutListe));
  previousButton.addEventListener("click", () => chargerListe(Math.max(0, debutListe - LIMITE_PAGE)));
  nextButton.addEventListener("click", () => chargerListe(debutListe + LIMITE_PAGE));
}

// Données affichées au démarrage : la première page de la liste
export async function chargerDonneesEntite() {
  await chargerListe(0);
}

async function rechercherEntite() {
  const { champRecherche, messagesDiv, deleteButton } = refs;
  const id = champRecherche.value.trim();
  if (!/^\d+$/.test(id) || Number(id) < 1) {
    afficherMessageAvecCompteARebours(messagesDiv, "Veuillez entrer un ID valide (entier positif)", 3, true);
    return;
  }
  effacerErreursEntite();

  try {
    const page = await rechercher(entite.ressource, id);
    const rangee = page.resultats[0];
    if (rangee) {
      // Remplir le formulaire et mettre à jour l'état
      remplirChampsEntite(entite.champs, rangee);
      idAffiche = rangee[entite.champId];
      deleteButton.disabled = false;
      afficherMessageAvecCompteARebours(messagesDiv, entite.messages.charge, 2, false);
    } else {
      oublierEntite();
      afficherMessageAvecCompteARebours(messagesDiv, entite.messages.introuvable, 3, true);
    }
  } catch (e) {
    console.error(e);
    oublierEntite();
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 3, true);
  }
}

function nouvelleEntite() {
  effacerErreursEntite();
  oublierEntite();
  // L'ID est généré par Oracle à l'insertion : on vide le champ de recherche
  refs.champRecherche.value = "";
  entite.champs[0].element.focus();
  afficherMessageAvecCompteARebours(refs.messagesDiv, "Prêt pour la création", 2, false);
}

async function enregistrerEntite() {
  const { champRecherche, messagesDiv, deleteButton } = refs;
  const donnees = lireFormulaireEntite();
  if (!donnees) return; // un champ obligatoire est vide : le message est sous le champ

  try {
    if (idAffiche) {
      // --- MODE UPDATE ---
      await modifier(entite.ressource, idAffiche, donnees);
      afficherMessageAvecCompteARebours(messagesDiv, entite.messages.modifie, 3, false);
    } else {
      // --- MODE CREATE ---
      const resultat = await inserer(entite.ressource, donnees);
      idAffiche = resultat[entite.cleId];
      champRecherche.value = idAffiche; // Afficher le nouvel ID
      deleteButton.disabled = false;
      afficherMessageAvecCompteARebours(messagesDiv, entite.messages.cree, 3, false);
    }
    chargerListe(debutListe); // la liste montre le changement
  } catch (e) {
    console.error(e);
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 5, true);
  }
}

async function supprimerEntiteAffichee() {
  const { champRecherche, messagesDiv } = refs;
  try {
    await supprimer(entite.ressource, idAffiche);
    afficherMessageAvecCompteARebours(messagesDiv, entite.messages.supprime, 3, false);
    oublierEntite();
    champRecherche.value = "";
    chargerListe(debutListe);
  } catch (e) {
    // Ex. 409 : un genre encore utilisé par un jeu ne peut pas être supprimé
    console.error(e);
    afficherMessageAvecCompteARebours(messagesDiv, await lireMessageErreur(e), 5, true);
  }
}

// Validation avant l'envoi : un champ obligatoire ne peut pas être vide. Les
// longueurs maximales sont celles des colonnes (attribut maxlength du HTML).
// Retourne le corps JSON, ou null si une donnée est invalide. Les règles
// d'affaires restent vérifiées par le PL/SQL.
function lireFormulaireEntite() {
  effacerErreursEntite();
  const donnees = {};
  let valide = true;
  for (const champ of entite.champs) {
    const valeur = champ.element.value.trim();
    if (champ.messageVide && valeur === "") {
      afficherErreur(champ.erreur, champ.messageVide);
      valide = false;
    }
    donnees[champ.cle] = valeur || null;
  }
  return valide ? donnees : null;
}

function effacerErreursEntite() {
  for (const champ of entite.champs) {
    if (champ.erreur) {
      afficherErreur(champ.erreur, "");
    }
  }
}

// Vide le formulaire : plus aucune rangée affichée (création possible)
function oublierEntite() {
  initialiserChampsEntite(entite.champs);
  idAffiche = null;
  refs.deleteButton.disabled = true;
}

async function chargerListe(debut) {
  const { tbodyListe, previousButton, nextButton, pageInfo } = refs;
  try {
    const page = await listerPage(entite.ressource, debut, LIMITE_PAGE);
    if (page.resultats.length === 0 && debut > 0) {
      // La dernière page est devenue vide (suppression) : page précédente
      return chargerListe(Math.max(0, debut - LIMITE_PAGE));
    }
    debutListe = debut;
    afficherListe(tbodyListe, page.resultats, entite.colonnes, entite.champId, choisirEntite, entite.messages.aucun);
    pageInfo.textContent = "Page " + (debut / LIMITE_PAGE + 1);
    previousButton.disabled = debut === 0;
    nextButton.disabled = page.resultats.length < LIMITE_PAGE;
  } catch (e) {
    console.error(e);
    afficherMessageTableau(tbodyListe, await lireMessageErreur(e), true, entite.colonnes.length);
    previousButton.disabled = true;
    nextButton.disabled = true;
  }
}

// Clic sur une ligne de la liste : même traitement qu'une recherche
function choisirEntite(id) {
  refs.champRecherche.value = id;
  rechercherEntite();
}
