/**
 * Couche données de l'entité JEU (package jeu_api).
 *
 * @author Sebastian Sanchez Gonzalez
 */
import { appelerFonction } from "./oracleApi.mjs";

// La date de sortie est reçue au format AAAA-MM-JJ
const PARAMS_JEU = `
  p_titre                    => :titre,
  p_description              => :description,
  p_date_sortie              => TO_DATE(:date_sortie, 'YYYY-MM-DD'),
  p_prix                     => :prix,
  p_genre_id_genre           => :genre_id_genre,
  p_concepteur_id_concepteur => :concepteur_id_concepteur`;

function bindsJeu(jeu) {
  return {
    titre: jeu.titre,
    description: jeu.description,
    date_sortie: jeu.date_sortie,
    prix: jeu.prix,
    genre_id_genre: jeu.genre_id_genre,
    concepteur_id_concepteur: jeu.concepteur_id_concepteur
  };
}

export function getJeux(debut, limite) {
  return appelerFonction(
    "jeu_api.jeu_select(p_debut => :debut, p_limite => :limite)",
    { debut, limite },
    "json"
  );
}

export function getJeu(id) {
  return appelerFonction("jeu_api.jeu_select(p_id_jeu => :id_jeu)", { id_jeu: id }, "json");
}

export function insertJeu(jeu) {
  return appelerFonction(
    `jeu_api.jeu_insert(p_id_jeu => :id_jeu, ${PARAMS_JEU})`,
    { id_jeu: jeu.id_jeu, ...bindsJeu(jeu) },
    "nombre"
  );
}

export function updateJeu(id, jeu) {
  return appelerFonction(
    `jeu_api.jeu_update(p_id_jeu => :id_jeu, ${PARAMS_JEU})`,
    { id_jeu: id, ...bindsJeu(jeu) },
    "nombre"
  );
}

export function deleteJeu(id) {
  return appelerFonction("jeu_api.jeu_delete(p_id_jeu => :id_jeu)", { id_jeu: id }, "nombre");
}
