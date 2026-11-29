/**
 * Routeur /api/genres.
 *
 * @author Sami Hassan Naib
 */
import { Router } from "express";
import * as ctrl from "../controllers/genres.mjs";

const router = Router();

router.get("/", ctrl.listerGenres);
router.get("/:id", ctrl.lireGenre);
router.post("/", ctrl.creerGenre);
router.put("/:id", ctrl.modifierGenre);
router.delete("/:id", ctrl.supprimerGenre);

export default router;
