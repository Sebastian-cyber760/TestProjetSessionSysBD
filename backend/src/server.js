// =====================================================================
// server.js - serveur API REST du projet GESTIONJEUX (Express)
//
// Repris de backend/src/server.js du dépôt 3gb-docker du cours, sans les
// routes de démonstration (/api/etudiants et /api/cours) : elles visent des
// tables qui n'existent pas dans le schéma GESTIONJEUX. Les routes du projet
// (/api/jeux, /api/genres, /api/concepteurs, /api/plateformes) s'ajoutent au
// livrable 4, avant le middleware 404.
//
// Toutes les routes sont préfixées par /api : c'est ce préfixe que nginx
// relaie vers ce conteneur (voir nginx/default.conf).
// =====================================================================

import express from "express";
import cors from "cors";
import logger from "./lib/logger.mjs";
import { initPool, query, closePool } from "./lib/db.js";
import { ErreurApi, documentErreur } from "./lib/erreurs.mjs";

const app = express();
const port = Number(process.env.PORT) || 3010;

// L'ordre compte : Express exécute les app.use() de haut en bas.
app.use(cors());
app.use(express.json());

// Trace de chaque requête : visible dans « docker compose logs -f api » et
// dans backend/logs/serveur.log
app.use((req, res, next) => {
  logger.log("info", `${req.method} ${req.originalUrl}`);
  next();
});

// ---------------------------------------------------------------------
// Santé : confirme que l'API vit ET qu'elle parle à Oracle avec le compte
// applicatif (USAGER doit valoir GESTIONJEUX)
// ---------------------------------------------------------------------
app.get("/api/sante", async (req, res) => {
  try {
    const r = await query(
      `SELECT SYSTIMESTAMP AS maintenant,
              SYS_CONTEXT('USERENV','DB_NAME')  AS base,
              SYS_CONTEXT('USERENV','CON_NAME') AS pdb,
              USER                              AS usager
         FROM dual`
    );
    res.json({ statut: "ok", oracle: r.rows[0] });
  } catch (err) {
    res.status(503).json({ statut: "erreur", message: err.message });
  }
});

// ---------------------------------------------------------------------
// Livrable 4 : brancher ici les routeurs du projet, par exemple
//   import jeuxRouter from "./routes/jeux.mjs";
//   app.use("/api/jeux", jeuxRouter);
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------
// 404 : atteint seulement si aucune route n'a répondu
// ---------------------------------------------------------------------
app.use((req, res) => {
  logger.log("error", `Route invalide : ${req.method} ${req.originalUrl}`);
  res.status(404).json({ status: "error",
    statusCode: 404, message: "la route est invalide" });
});

// ---------------------------------------------------------------------
// Erreurs : Express reconnaît ce middleware à ses 4 paramètres
// ---------------------------------------------------------------------
app.use((err, req, res, next) => {
  // ErreurApi : document JSON:API { errors: [...] }
  if (err instanceof ErreurApi) {
    logger.log("error", `${err.status} ${err.title} : ${err.message}`);
    return res.status(err.status).json(documentErreur(err));
  }
  logger.log("error", err.stack ?? err);
  const code = err.status ?? 500; // 400 : JSON invalide (express.json)
  res.status(code).json({ status: "error",
    statusCode: code,
    message: code === 500
      ? "Erreur interne du serveur" : err.message });
});

// ---------------------------------------------------------------------
// Démarrage : le pool Oracle d'abord, puis l'écoute sur 0.0.0.0
// (127.0.0.1 refuserait nginx et Postman, qui sont hors du conteneur)
// ---------------------------------------------------------------------
await initPool();
const serveur = app.listen(port, "0.0.0.0", () => {
  logger.log("info", `API sur le port ${port}`);
});

// Arrêt propre sur « docker compose down » / Ctrl-C
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, async () => {
    logger.log("info", `${signal} reçu, arrêt en cours...`);
    serveur.close();
    await closePool();
    process.exit(0);
  });
}
