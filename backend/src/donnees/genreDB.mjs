/**
 * Couche données de l'entité GENRE (package genre_api).
 *
 * @author Sami Hassan Naib
 */
import { appelerFonction } from "./oracleApi.mjs";

export function getGenres(debut, limite) {
  return appelerFonction(
    "genre_api.genre_select(p_debut => :debut, p_limite => :limite)",
    { debut, limite },
    "json"
  );
}

export function getGenre(id) {
  return appelerFonction("genre_api.genre_select(p_id_genre => :id_genre)", { id_genre: id }, "json");
}

export function insertGenre(genre) {
  return appelerFonction(
    "genre_api.genre_insert(p_id_genre => :id_genre, p_nom_genre => :nom_genre, p_description => :description)",
    { id_genre: genre.id_genre, nom_genre: genre.nom_genre, description: genre.description },
    "nombre"
  );
}

export function updateGenre(id, genre) {
  return appelerFonction(
    "genre_api.genre_update(p_id_genre => :id_genre, p_nom_genre => :nom_genre, p_description => :description)",
    { id_genre: id, nom_genre: genre.nom_genre, description: genre.description },
    "nombre"
  );
}

export function deleteGenre(id) {
  return appelerFonction("genre_api.genre_delete(p_id_genre => :id_genre)", { id_genre: id }, "nombre");
}
