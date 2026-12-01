---- INSTALLATION DE LA BASE DU PROJET GESTIONJEUX ----
/*
 * Script lancé à la main (« Rendu attendu » du projet) : il exécute tous les autres
 * scripts dans le bon ordre. Dans un terminal, à la racine du dépôt (README,
 * section 8.4, étape 2) :
 *   docker compose exec oracle-db sqlplus "system/<ORACLE_PASSWORD>@//localhost:1521/FREEPDB1" "@/sql/app/install.sql"
 * Ordre d'exécution (Rendu attendu) :
 *   1. app/utilisateur.sql, connecté comme SYSTEM
 *   2. logger/logger_install.sql, puis toutes les étapes suivantes comme GESTIONJEUX
 *   3. app/schema_applicatif.sql
 *   4. les spécifications des packages (app/packages, fichiers .pks)
 *   5. les corps des packages (app/packages, fichiers .pkb)
 *   6. app/insert_data.sql
 *   7. les tests (app/packages_tests, fichiers .pks et .pkb), puis app/exec_tests.sql
 * Dans le conteneur, /sql est le dossier oracle/ du dépôt. Chaque script est appelé
 * par son chemin complet (@/sql/...) : SQL*Plus le trouve quel que soit son dossier
 * courant, même dans un sous-dossier. Seul ce script se termine par EXIT.
 * Prérequis : utPLSQL installé comme SYS (README, section 8.4, étape 1), car
 * l'étape 7 compile et exécute les tests.
 * Le script peut être relancé : le compte existant est gardé, Logger est réinstallé
 * par-dessus et les tables sont recréées avec leurs données de départ.
 * Les mots de passe des deux CONNECT sont ceux de .env.example : ORACLE_PASSWORD
 * pour system et APP_USER_PASSWORD pour gestionjeux.
 */
SET SERVEROUTPUT ON

-- Création du compte applicatif
CONNECT system/Oracle3GB_2026@//localhost:1521/FREEPDB1
SET SERVEROUTPUT ON
@/sql/app/utilisateur.sql

-- Connexion au schéma applicatif
CONNECT gestionjeux/MotDePasseJeux@//localhost:1521/FREEPDB1
SET SERVEROUTPUT ON

-- Installation du logger
@/sql/logger/logger_install.sql

-- Création des tables
@/sql/app/schema_applicatif.sql

-- Compilation des spécifications
@/sql/app/packages/api_erreurs.pks
@/sql/app/packages/genre_api.pks
@/sql/app/packages/concepteur_api.pks
@/sql/app/packages/plateforme_api.pks
@/sql/app/packages/jeu_api.pks

-- Compilation des corps des packages
@/sql/app/packages/genre_api.pkb
@/sql/app/packages/concepteur_api.pkb
@/sql/app/packages/plateforme_api.pkb
@/sql/app/packages/jeu_api.pkb

-- Insertion des données initiales
@/sql/app/insert_data.sql

-- Tests unitaires : spécifications, puis corps des packages de tests
@/sql/app/packages_tests/genre_api_test.pks
@/sql/app/packages_tests/concepteur_api_test.pks
@/sql/app/packages_tests/plateforme_api_test.pks
@/sql/app/packages_tests/jeu_api_test.pks
@/sql/app/packages_tests/genre_api_test.pkb
@/sql/app/packages_tests/concepteur_api_test.pkb
@/sql/app/packages_tests/plateforme_api_test.pkb
@/sql/app/packages_tests/jeu_api_test.pkb

-- Packages (statut VALID attendu) et erreurs de compilation (aucune rangée attendue)
COLUMN object_name FORMAT A30
COLUMN object_type FORMAT A15
COLUMN status      FORMAT A10
SELECT object_name, object_type, status
  FROM user_objects
 WHERE object_type IN ('PACKAGE', 'PACKAGE BODY')
 ORDER BY object_name, object_type;

COLUMN name FORMAT A30
COLUMN type FORMAT A15
COLUMN text FORMAT A60
SELECT name, type, line, position, text FROM user_errors ORDER BY name, sequence;

-- Exécution des tests (dernière ligne attendue : 44 tests, 0 failed, 0 errored)
@/sql/app/exec_tests.sql

COMMIT;
EXIT SUCCESS
