// =====================================================================
// api.js - communication avec l'API REST (Leçon 12, diapos 22 à 28)
//
// Repris de frontend/api.js du dépôt 3gb-docker du cours : mêmes en-têtes,
// et la réponse est lancée (throw response) quand son statut n'est pas OK.
// Les quatre fonctions du cours visent ici /api/jeux. S'y ajoutent la
// lecture d'une page (liste des jeux, des genres et des concepteurs) et la
// lecture du message d'erreur envoyé par l'API.
// =====================================================================

// La page est servie par nginx (http://localhost:8080), qui relaie /api/
// vers le conteneur api. Même origine : aucune adresse ni port ici (diapo 23).
const HOST = "/api";

// Sans Content-Type: application/json, express.json() ignore le corps
// et req.body reste undefined (diapo 24).
const ENTETES_JSON = { Accept: "application/json", "Content-Type": "application/json" };

// Nombre maximal de rangées par page accepté par l'API (c_limite_max des packages)
const LIMITE_MAX = 10;

export async function rechercherJeu(id_jeu) {
  const response = await fetch(`${HOST}/jeux/${id_jeu}`);
  if (!response.ok) throw response;
  return normaliserPage(await response.json());
}

export async function insererJeu(jeuData) {
  const response = await fetch(`${HOST}/jeux`, {
    method: "POST",
    headers: ENTETES_JSON,
    body: JSON.stringify(jeuData),
    redirect: "follow",
  });
  if (!response.ok) throw response;
  return response.json(); // { id_jeu: n }
}

export async function modifierJeu(id_jeu, jeuData) {
  const response = await fetch(`${HOST}/jeux/${id_jeu}`, {
    method: "PUT",
    headers: ENTETES_JSON,
    body: JSON.stringify(jeuData),
    redirect: "follow",
  });
  if (!response.ok) throw response;
  return response.json(); // { id_jeu: n, nbre_rangees: 1 }
}

export async function supprimerJeu(id_jeu) {
  const response = await fetch(`${HOST}/jeux/${id_jeu}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
    redirect: "follow",
  });
  if (!response.ok) throw response;
  // 204 No Content : le corps est vide, response.json() provoquerait une erreur (diapo 28)
  return response;
}

// Une page d'une ressource (jeux, genres, concepteurs ou plateformes) :
// { limite, debut, taille, resultats: [...] }
export async function listerPage(ressource, debut, limite) {
  const response = await fetch(`${HOST}/${ressource}?debut=${debut}&limite=${limite}`);
  if (!response.ok) throw response;
  return normaliserPage(await response.json());
}

export function listerJeux(debut, limite) {
  return listerPage("jeux", debut, limite);
}

// Toutes les rangées d'une ressource, page par page (listes déroulantes)
export async function listerTout(ressource) {
  const elements = [];
  for (let debut = 0; ; debut += LIMITE_MAX) {
    const page = await listerPage(ressource, debut, LIMITE_MAX);
    elements.push(...page.resultats);
    if (page.resultats.length < LIMITE_MAX) return elements;
  }
}

// Message à afficher pour une erreur (diapos 18 à 20) : le « detail » du
// document JSON:API de l'API (ou de nginx), le « message » des erreurs
// générales du serveur, sinon le statut HTTP.
export async function lireMessageErreur(erreur) {
  if (erreur instanceof Response) {
    try {
      const corps = await erreur.json();
      if (corps.errors && corps.errors.length > 0) {
        return corps.errors[0].detail || corps.errors[0].title;
      }
      if (corps.message) {
        return corps.message;
      }
    } catch (erreurJson) {
      // Corps vide ou qui n'est pas du JSON : on garde le statut HTTP
    }
    return "Erreur HTTP : " + erreur.status;
  }
  return "Impossible de joindre l'API : " + erreur.message;
}

// Une page vide arrive avec "resultats": null. Les tableaux JSON produits par
// Oracle (JSON_ARRAYAGG) sont de vrais tableaux; s'ils arrivaient comme du
// texte, on les convertit pour que la page reste utilisable.
function normaliserPage(page) {
  const resultats = enTableau(page.resultats);
  for (const element of resultats) {
    if ("PLATEFORMES" in element) {
      element.PLATEFORMES = enTableau(element.PLATEFORMES).filter((nom) => nom !== null);
    }
  }
  return { ...page, resultats };
}

function enTableau(valeur) {
  if (valeur === null || valeur === undefined) return [];
  if (typeof valeur === "string") return JSON.parse(valeur);
  return valeur;
}
