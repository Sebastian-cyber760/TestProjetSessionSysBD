/**
 * Routeur /api/concepteurs.
 *
 * @author Maxime Maindron
 */
import { Router } from "express";
import * as ctrl from "../controllers/concepteurs.mjs";

const router = Router();

router.get("/", ctrl.listerConcepteurs);
router.get("/:id", ctrl.lireConcepteur);
router.post("/", ctrl.creerConcepteur);
router.put("/:id", ctrl.modifierConcepteur);
router.delete("/:id", ctrl.supprimerConcepteur);

export default router;
