/**
 * Contrôleur de l'entité JEU.
 *
 * @author Sebastian Sanchez Gonzalez
 */
import * as jeuDB from "../donnees/jeuDB.mjs";
import { lireId, lirePagination, lireCorps, texte, nombre, date } from "./validation.mjs";

function corpsJeu(req) {
  const corps = lireCorps(req);
  return {
    id_jeu: nombre(corps, "id_jeu"),
    titre: texte(corps, "titre"),
    description: texte(corps, "description"),
    date_sortie: date(corps, "date_sortie"),
    prix: nombre(corps, "prix"),
    genre_id_genre: nombre(corps, "genre_id_genre"),
    concepteur_id_concepteur: nombre(corps, "concepteur_id_concepteur")
  };
}

export async function listerJeux(req, res) {
  const { debut, limite } = lirePagination(req.query);
  res.status(200).json(await jeuDB.getJeux(debut, limite));
}

export async function lireJeu(req, res) {
  res.status(200).json(await jeuDB.getJeu(lireId(req)));
}

export async function creerJeu(req, res) {
  const id = await jeuDB.insertJeu(corpsJeu(req));
  res.status(201).location(`${req.baseUrl}/${id}`).json({ id_jeu: id });
}

export async function modifierJeu(req, res) {
  const id = lireId(req);
  const nbre = await jeuDB.updateJeu(id, corpsJeu(req));
  res.status(200).json({ id_jeu: id, nbre_rangees: nbre });
}

export async function supprimerJeu(req, res) {
  await jeuDB.deleteJeu(lireId(req));
  res.status(204).end();
}
