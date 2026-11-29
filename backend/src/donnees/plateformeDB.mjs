/**
 * Couche données de l'entité PLATEFORME (package plateforme_api).
 *
 * @author Hady Kaba
 */
import { appelerFonction } from "./oracleApi.mjs";

export function getPlateformes(debut, limite) {
  return appelerFonction(
    "plateforme_api.plateforme_select(p_debut => :debut, p_limite => :limite)",
    { debut, limite },
    "json"
  );
}

export function getPlateforme(id) {
  return appelerFonction(
    "plateforme_api.plateforme_select(p_id_plateforme => :id_plateforme)",
    { id_plateforme: id },
    "json"
  );
}

export function insertPlateforme(plateforme) {
  return appelerFonction(
    "plateforme_api.plateforme_insert(p_id_plateforme => :id_plateforme, p_nom_plateforme => :nom_plateforme)",
    { id_plateforme: plateforme.id_plateforme, nom_plateforme: plateforme.nom_plateforme },
    "nombre"
  );
}

export function updatePlateforme(id, plateforme) {
  return appelerFonction(
    "plateforme_api.plateforme_update(p_id_plateforme => :id_plateforme, p_nom_plateforme => :nom_plateforme)",
    { id_plateforme: id, nom_plateforme: plateforme.nom_plateforme },
    "nombre"
  );
}

export function deletePlateforme(id) {
  return appelerFonction(
    "plateforme_api.plateforme_delete(p_id_plateforme => :id_plateforme)",
    { id_plateforme: id },
    "nombre"
  );
}
