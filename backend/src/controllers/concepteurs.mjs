/**
 * Contrôleur de l'entité CONCEPTEUR.
 *
 * @author Maxime Maindron
 */
import * as concepteurDB from "../donnees/concepteurDB.mjs";
import { lireId, lirePagination, lireCorps, texte, nombre } from "./validation.mjs";

function corpsConcepteur(req) {
  const corps = lireCorps(req);
  return {
    id_concepteur: nombre(corps, "id_concepteur"),
    nom_concepteur: texte(corps, "nom_concepteur"),
    pays: texte(corps, "pays")
  };
}

export async function listerConcepteurs(req, res) {
  const { debut, limite } = lirePagination(req.query);
  res.status(200).json(await concepteurDB.getConcepteurs(debut, limite));
}

export async function lireConcepteur(req, res) {
  res.status(200).json(await concepteurDB.getConcepteur(lireId(req)));
}

export async function creerConcepteur(req, res) {
  const id = await concepteurDB.insertConcepteur(corpsConcepteur(req));
  res.status(201).location(`${req.baseUrl}/${id}`).json({ id_concepteur: id });
}

export async function modifierConcepteur(req, res) {
  const id = lireId(req);
  const nbre = await concepteurDB.updateConcepteur(id, corpsConcepteur(req));
  res.status(200).json({ id_concepteur: id, nbre_rangees: nbre });
}

export async function supprimerConcepteur(req, res) {
  await concepteurDB.deleteConcepteur(lireId(req));
  res.status(204).end();
}
