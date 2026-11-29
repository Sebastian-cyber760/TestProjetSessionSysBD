/**
 * Contrôleur de l'entité PLATEFORME.
 *
 * @author Hady Kaba
 */
import * as plateformeDB from "../donnees/plateformeDB.mjs";
import { lireId, lirePagination, lireCorps, texte, nombre } from "./validation.mjs";

function corpsPlateforme(req) {
  const corps = lireCorps(req);
  return {
    id_plateforme: nombre(corps, "id_plateforme"),
    nom_plateforme: texte(corps, "nom_plateforme")
  };
}

export async function listerPlateformes(req, res) {
  const { debut, limite } = lirePagination(req.query);
  res.status(200).json(await plateformeDB.getPlateformes(debut, limite));
}

export async function lirePlateforme(req, res) {
  res.status(200).json(await plateformeDB.getPlateforme(lireId(req)));
}

export async function creerPlateforme(req, res) {
  const id = await plateformeDB.insertPlateforme(corpsPlateforme(req));
  res.status(201).location(`${req.baseUrl}/${id}`).json({ id_plateforme: id });
}

export async function modifierPlateforme(req, res) {
  const id = lireId(req);
  const nbre = await plateformeDB.updatePlateforme(id, corpsPlateforme(req));
  res.status(200).json({ id_plateforme: id, nbre_rangees: nbre });
}

export async function supprimerPlateforme(req, res) {
  await plateformeDB.deletePlateforme(lireId(req));
  res.status(204).end();
}
