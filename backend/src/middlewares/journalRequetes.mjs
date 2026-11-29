/**
 * Journalise chaque requête : méthode, URI, code retour, durée et identifiant.
 *
 * @author Hady Kaba
 */
import { randomUUID } from "node:crypto";
import logger from "../lib/logger.mjs";

export default function journalRequetes(req, res, next) {
  const debut = process.hrtime.bigint();
  req.id = randomUUID();
  res.setHeader("X-Request-Id", req.id);

  res.on("finish", () => {
    const dureeMs = Math.round(Number(process.hrtime.bigint() - debut) / 1e5) / 10;
    const niveau = res.statusCode >= 500 ? "error" : res.statusCode >= 400 ? "warn" : "info";
    logger.log(
      niveau,
      `${req.method} ${req.originalUrl} ${res.statusCode} ${dureeMs} ms [${req.id}]`
    );
  });

  next();
}
