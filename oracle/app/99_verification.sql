-- =====================================================================
-- 99_verification.sql
--
-- Vérification de l'environnement, sur le modèle de 99_verification.sql
-- du dépôt 3gb-docker du cours (dernière étape de l'exemple « Étapes
-- conteneur » de l'enseignante) : confirme qu'Oracle répond, que la PDB
-- est la bonne, que le compte GESTIONJEUX est actif et que les tables, les
-- données et les packages du projet existent (README, section 8.4, étape 4).
--
--   docker compose exec oracle-db sqlplus -s "gestionjeux/<APP_USER_PASSWORD>@//localhost:1521/FREEPDB1" "@/sql/app/99_verification.sql"
--
-- Aucune redirection d'entrée standard : la commande est identique sur
-- macOS, Linux, PowerShell et l'invite de commandes Windows.
-- =====================================================================

SET LINESIZE 120
SET PAGESIZE 50
SET FEEDBACK OFF

COLUMN element FORMAT A22
COLUMN valeur  FORMAT A40

PROMPT
PROMPT === Vérification de l'environnement GESTIONJEUX ===
PROMPT

SELECT 'Base (CDB)'      AS element, SYS_CONTEXT('USERENV','DB_NAME')  AS valeur FROM dual
UNION ALL
SELECT 'PDB courante',                SYS_CONTEXT('USERENV','CON_NAME')          FROM dual
UNION ALL
SELECT 'Usager connecté',             USER                                        FROM dual
UNION ALL
SELECT 'Version',                     (SELECT version_full FROM product_component_version WHERE ROWNUM = 1) FROM dual
UNION ALL
SELECT 'Tables du projet',            TO_CHAR(COUNT(*))  FROM user_tables
 WHERE table_name IN ('GENRE', 'CONCEPTEUR', 'PLATEFORME', 'JEU', 'JEU_PLATEFORME',
                      'UTILISATEUR', 'DROIT', 'UTILISATEUR_DROIT', 'SESSION', 'DEMANDE_VENDEUR')
UNION ALL
SELECT 'Lignes dans JEU',             TO_CHAR(COUNT(*))  FROM jeu
UNION ALL
SELECT 'Packages invalides',          TO_CHAR(COUNT(*))  FROM user_objects
 WHERE object_type IN ('PACKAGE', 'PACKAGE BODY')
   AND status <> 'VALID';

PROMPT
PROMPT Attendu : PDB = FREEPDB1, usager = GESTIONJEUX, 10 tables, JEU = 4 lignes, 0 package invalide.
PROMPT

EXIT;
