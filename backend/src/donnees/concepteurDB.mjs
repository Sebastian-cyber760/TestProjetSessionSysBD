/**
 * Couche données de l'entité CONCEPTEUR (package concepteur_api).
 *
 * @author Maxime Maindron
 */
import { appelerFonction } from "./oracleApi.mjs";

export function getConcepteurs(debut, limite) {
  return appelerFonction(
    "concepteur_api.concepteur_select(p_debut => :debut, p_limite => :limite)",
    { debut, limite },
    "json"
  );
}

export function getConcepteur(id) {
  return appelerFonction(
    "concepteur_api.concepteur_select(p_id_concepteur => :id_concepteur)",
    { id_concepteur: id },
    "json"
  );
}

export function insertConcepteur(concepteur) {
  return appelerFonction(
    "concepteur_api.concepteur_insert(p_id_concepteur => :id_concepteur, p_nom_concepteur => :nom_concepteur, p_pays => :pays)",
    {
      id_concepteur: concepteur.id_concepteur,
      nom_concepteur: concepteur.nom_concepteur,
      pays: concepteur.pays
    },
    "nombre"
  );
}

export function updateConcepteur(id, concepteur) {
  return appelerFonction(
    "concepteur_api.concepteur_update(p_id_concepteur => :id_concepteur, p_nom_concepteur => :nom_concepteur, p_pays => :pays)",
    { id_concepteur: id, nom_concepteur: concepteur.nom_concepteur, pays: concepteur.pays },
    "nombre"
  );
}

export function deleteConcepteur(id) {
  return appelerFonction(
    "concepteur_api.concepteur_delete(p_id_concepteur => :id_concepteur)",
    { id_concepteur: id },
    "nombre"
  );
}
