/**
 * Routeur /api/plateformes.
 *
 * @author Hady Kaba
 */
import { Router } from "express";
import * as ctrl from "../controllers/plateformes.mjs";

const router = Router();

router.get("/", ctrl.listerPlateformes);
router.get("/:id", ctrl.lirePlateforme);
router.post("/", ctrl.creerPlateforme);
router.put("/:id", ctrl.modifierPlateforme);
router.delete("/:id", ctrl.supprimerPlateforme);

export default router;
