/**
 * Vérifie la forme des données reçues. Les règles d'affaires sont dans le PL/SQL.
 *
 * @author Hady Kaba
 */
import { ErreurApi } from "../lib/erreurs.mjs";

const ENTIER = /^\d+$/;
const DATE_ISO = /^\d{4}-\d{2}-\d{2}$/;

export function lireId(req) {
  const brut = req.params.id;
  if (!ENTIER.test(brut) || Number(brut) < 1) {
    throw new ErreurApi(400, "Donnée invalide", `Identifiant invalide : « ${brut} » (entier positif attendu).`);
  }
  return Number(brut);
}

export function lirePagination(query) {
  const lire = (nom, defaut) => {
    const brut = query[nom];
    if (brut === undefined || brut === "") return defaut;
    if (!ENTIER.test(String(brut))) {
      throw new ErreurApi(400, "Donnée invalide", `Paramètre « ${nom} » invalide : entier positif ou nul attendu.`);
    }
    return Number(brut);
  };
  return { debut: lire("debut", 0), limite: lire("limite", 5) };
}

export function lireCorps(req) {
  const corps = req.body;
  if (corps === undefined || corps === null || typeof corps !== "object" || Array.isArray(corps)) {
    throw new ErreurApi(
      400,
      "Donnée invalide",
      "Le corps de la requête doit être un objet JSON (en-tête Content-Type: application/json)."
    );
  }
  return corps;
}

export function texte(corps, champ) {
  const valeur = corps[champ];
  if (valeur === undefined || valeur === null) return null;
  if (typeof valeur !== "string") throw new ErreurApi(400, "Donnée invalide", `Le champ « ${champ} » doit être un texte.`);
  return valeur;
}

export function nombre(corps, champ) {
  const valeur = corps[champ];
  if (valeur === undefined || valeur === null || valeur === "") return null;
  const n = Number(valeur);
  if (!Number.isFinite(n)) throw new ErreurApi(400, "Donnée invalide", `Le champ « ${champ} » doit être un nombre.`);
  return n;
}

export function date(corps, champ) {
  const valeur = corps[champ];
  if (valeur === undefined || valeur === null || valeur === "") return null;
  if (typeof valeur !== "string" || !DATE_ISO.test(valeur) || Number.isNaN(Date.parse(valeur))) {
    throw new ErreurApi(400, "Donnée invalide", `Le champ « ${champ} » doit être une date au format AAAA-MM-JJ.`);
  }
  return valeur;
}
