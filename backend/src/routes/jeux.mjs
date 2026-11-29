/**
 * Routeur /api/jeux.
 *
 * @author Sebastian Sanchez Gonzalez
 */
import { Router } from "express";
import * as ctrl from "../controllers/jeux.mjs";

const router = Router();

router.get("/", ctrl.listerJeux);
router.get("/:id", ctrl.lireJeu);
router.post("/", ctrl.creerJeu);
router.put("/:id", ctrl.modifierJeu);
router.delete("/:id", ctrl.supprimerJeu);

export default router;
