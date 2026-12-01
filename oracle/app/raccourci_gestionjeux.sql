---- RACCOURCIS : COMMANDES À EXÉCUTER CONNECTÉ COMME GESTIONJEUX DANS FREEPDB1 ----
/*
 * Équivalent de raccourci_tp1l2.sql dans l'exemple cours.zip (Leçon 9, diapo 65).
 * Ce n'est pas un script à lancer d'un bloc : sélectionnez une commande (ou un
 * groupe), puis exécutez-la avec le bouton execute script. Remplacez les chemins
 * par les vôtres.
 * L'installation complète (compte, Logger, tables, packages, données et tests) se
 * fait dans un terminal avec app/install.sql (README, section 8.4, étape 2) : ce
 * script appelle les autres par leur chemin dans le conteneur (/sql/...), qui
 * n'existe pas sur le poste. Les commandes ci-dessous servent à vérifier
 * l'installation et à travailler au quotidien.
 */

-- 1. Vérifier utPLSQL (document « Installation et utilisation de utPLSQ-framework »,
--    étape 4) et les droits du débogueur (document « Configuration du débogueur »)
SELECT substr(ut.version(),1,60) AS ut_version FROM dual;

SELECT *
  FROM USER_SYS_PRIVS
 WHERE PRIVILEGE LIKE 'DEBUG%';

-- 2. Vérifier Logger, installé par install.sql (document « Installation et
--    utilisation de Logger », étape 5)
SELECT * FROM logger_logs;

-- 3. Réexécuter seulement les tests unitaires
-- À spécifier : le chemin du dossier oracle\app du projet (exemple : C:\Users\sebastian\cours3GB\Projet-session-Groupe-1\oracle\app)
cd "chemin"
@@exec_tests.sql

-- 4. Démonstration des appels de l'API (tout est annulé à la fin)
@@exemples_appels_api.sql

-- 5. Les 20 traces Logger les plus récentes
SELECT id, logger_level, scope, text, extra
  FROM logger_logs
 ORDER BY id DESC
 FETCH FIRST 20 ROWS ONLY;
