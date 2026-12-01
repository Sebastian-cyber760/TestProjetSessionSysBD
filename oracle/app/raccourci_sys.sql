---- RACCOURCIS : COMMANDES À EXÉCUTER CONNECTÉ COMME SYS DANS FREEPDB1 ----
/*
 * Équivalent de raccourci_sys.sql dans l'exemple cours.zip (Leçon 9, diapo 65).
 * Ce n'est pas un script à lancer d'un bloc : sélectionnez une commande (ou un
 * groupe de commandes), puis exécutez-la avec le bouton execute script.
 * Remplacez les chemins par les vôtres.
 * Prérequis : les trois conteneurs démarrés avec « docker compose up -d --build »
 * (README, section 8.3). À la création de la base, le conteneur Oracle joue tout
 * seul oracle/init/001_schema_base.sql (tablespace, rôle et profil du cours) :
 * ni utPLSQL ni Logger ne sont installés à ce moment.
 * Le compte GESTIONJEUX, Logger, les tables, les packages, les données et les
 * tests sont installés ensuite par app/install.sql, dans un terminal (README,
 * section 8.4, étape 2).
 */

-- 1. Se placer dans la base enfichable (document « Configuration du débogueur »)
ALTER SESSION SET CONTAINER = FREEPDB1;

-- 2. Une seule fois par base, AVANT install.sql : installer utPLSQL comme SYS dans
--    FREEPDB1 (document « Installation et utilisation de utPLSQ-framework », étape 3;
--    README, section 8.4, étape 1). Exécutez les deux lignes ensemble.
-- À spécifier : le dossier source de utPLSQL décompressé (exemple du document : C:\Users\Downloads\utPLSQL\source)
cd "chemin"
@install_headless_with_trigger.sql

-- 3. Vérifier que utPLSQL est installé : le compte UT3 existe (une rangée attendue).
--    La version se vérifie connecté comme GESTIONJEUX (étape 1 de
--    raccourci_gestionjeux.sql).
SELECT username, account_status
  FROM dba_users
 WHERE username = 'UT3';

-- 4. Après install.sql : vérifier la règle ACL du débogueur (document
--    « Configuration du débogueur »), créée par utilisateur.sql.
SELECT HOST,
       LOWER_PORT,
       UPPER_PORT
  FROM DBA_HOST_ACLS;
