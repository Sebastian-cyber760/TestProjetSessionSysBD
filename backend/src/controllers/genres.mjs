/**
 * Contrôleur de l'entité GENRE.
 *
 * @author Sami Hassan Naib
 */
import * as genreDB from "../donnees/genreDB.mjs";
import { lireId, lirePagination, lireCorps, texte, nombre } from "./validation.mjs";

function corpsGenre(req) {
  const corps = lireCorps(req);
  return {
    id_genre: nombre(corps, "id_genre"),
    nom_genre: texte(corps, "nom_genre"),
    description: texte(corps, "description")
  };
}

export async function listerGenres(req, res) {
  const { debut, limite } = lirePagination(req.query);
  res.status(200).json(await genreDB.getGenres(debut, limite));
}

export async function lireGenre(req, res) {
  res.status(200).json(await genreDB.getGenre(lireId(req)));
}

export async function creerGenre(req, res) {
  const id = await genreDB.insertGenre(corpsGenre(req));
  res.status(201).location(`${req.baseUrl}/${id}`).json({ id_genre: id });
}

export async function modifierGenre(req, res) {
  const id = lireId(req);
  const nbre = await genreDB.updateGenre(id, corpsGenre(req));
  res.status(200).json({ id_genre: id, nbre_rangees: nbre });
}

export async function supprimerGenre(req, res) {
  await genreDB.deleteGenre(lireId(req));
  res.status(204).end();
}
