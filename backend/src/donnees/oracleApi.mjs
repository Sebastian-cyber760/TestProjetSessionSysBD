/**
 * Appelle une fonction des packages PL/SQL <entite>_api et traduit ses erreurs.
 *
 * @author Hady Kaba
 */
import { oracledb } from "../lib/db.js";
import { ErreurApi } from "../lib/erreurs.mjs";

// Codes du package api_erreurs
const ERREURS_AFFAIRES = {
  20001: { status: 404, title: "Ressource introuvable" },
  20002: { status: 400, title: "Donnée invalide" },
  20003: { status: 409, title: "Conflit" }
};

export function traduireErreurOracle(err) {
  const affaire = ERREURS_AFFAIRES[err?.errorNum];
  if (!affaire) return err;
  // Garde seulement le message de la première ligne, sans le préfixe « ORA-2000x: »
  const detail = String(err.message).split("\n")[0].replace(/^ORA-\d+:\s*/, "");
  return new ErreurApi(affaire.status, affaire.title, detail, String(-err.errorNum));
}

/**
 * @param {string} appel  ex. "jeu_api.jeu_select(p_id_jeu => :id_jeu)"
 * @param {object} binds  valeurs des variables de liaison
 * @param {"json"|"nombre"} typeRetour  VARCHAR2 JSON ou NUMBER
 */
export async function appelerFonction(appel, binds, typeRetour) {
  const retour =
    typeRetour === "json"
      ? { dir: oracledb.BIND_OUT, type: oracledb.STRING, maxSize: 4000 }
      : { dir: oracledb.BIND_OUT, type: oracledb.NUMBER };

  // oracledb refuse undefined : un champ absent devient NULL
  const valeurs = Object.fromEntries(
    Object.entries(binds).map(([cle, valeur]) => [cle, valeur ?? null])
  );

  let connexion;
  try {
    connexion = await oracledb.getConnection("default");
    const resultat = await connexion.execute(`BEGIN :retour := ${appel}; END;`, {
      ...valeurs,
      retour
    });
    const valeur = resultat.outBinds.retour;
    return typeRetour === "json" ? JSON.parse(valeur) : valeur;
  } catch (err) {
    throw traduireErreurOracle(err);
  } finally {
    if (connexion) await connexion.close();
  }
}
