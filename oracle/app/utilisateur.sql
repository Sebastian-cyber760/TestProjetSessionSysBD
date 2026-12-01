---- CRÉATION DU COMPTE GESTIONJEUX ET DE SES PRIVILÈGES (CONNECTÉ COMME SYSTEM) ----
/*
 * Étape 1 du « Rendu attendu », appelée par install.sql, connecté comme SYSTEM
 * dans FREEPDB1 : crée le compte propriétaire du schéma et lui donne les
 * privilèges nécessaires. Le tablespace TBS_3GB, le rôle R_APP_3GB et le profil
 * P_COURS_3GB viennent de oracle/init/001_schema_base.sql, joué automatiquement
 * à la création de la base. Modèle : 10_utilisateur.sql et 15_privileges_logger.sql
 * du dépôt 3gb-docker du cours.
 * Le compte n'est créé que s'il n'existe pas encore : install.sql peut être relancé.
 * Pas d'EXIT : install.sql continue après ce script.
 * Ne jamais créer les tables, l'API, Logger ou les tests dans SYSTEM ou SYS : tout
 * va dans GESTIONJEUX.
 */

-- Doivent correspondre à APP_USER et APP_USER_PASSWORD du fichier .env (modèle :
-- .env.example) et à la ligne CONNECT gestionjeux de install.sql
DEFINE app_user     = gestionjeux
DEFINE app_password = "MotDePasseJeux"

-- Création du compte, seulement s'il n'existe pas encore : SELECT ... INTO, IF et
-- SQL dynamique (Leçon 6, diapos 14, 30 et 45; Leçon 9, diapo 22)
DECLARE
  l_nbre_comptes NUMBER;
BEGIN
  SELECT COUNT(*)
    INTO l_nbre_comptes
    FROM dba_users
   WHERE username = UPPER('&app_user');

  IF l_nbre_comptes = 0 THEN
    EXECUTE IMMEDIATE 'CREATE USER &app_user IDENTIFIED BY &app_password'
                   || ' DEFAULT TABLESPACE tbs_3gb'
                   || ' QUOTA UNLIMITED ON tbs_3gb'
                   || ' PROFILE p_cours_3gb';
    DBMS_OUTPUT.PUT_LINE('Compte &app_user créé.');
  ELSE
    DBMS_OUTPUT.PUT_LINE('Compte &app_user déjà existant : il est gardé.');
  END IF;
END;
/

-- Les privilèges passent par le rôle du schéma de base (CREATE SESSION, TABLE,
-- VIEW, SEQUENCE, PROCEDURE, TRIGGER et SYNONYM), pas par des GRANT directs.
GRANT r_app_3gb TO &app_user;

-- Le rôle doit être actif par défaut, sinon node-oracledb se connecte sans
-- aucun privilège (10_utilisateur.sql du cours).
ALTER USER &app_user DEFAULT ROLE ALL;

-- Privilèges exigés par Logger et absents du rôle : Logger crée un CONTEXT et
-- des JOBS de purge (15_privileges_logger.sql du cours; document « Installation
-- et utilisation de Logger », étape 3).
GRANT CREATE JOB         TO &app_user;
GRANT CREATE ANY CONTEXT TO &app_user;

-- Droits du débogueur PL/SQL (document « Configuration du débogueur », section 4)
GRANT DEBUG CONNECT SESSION TO &app_user;
GRANT DEBUG ANY PROCEDURE   TO &app_user;

-- Autorise le débogueur de VS Code (protocole JDWP, ports 4000 à 4999), selon la
-- section 5 du document « Configuration du débogueur ». host : adresse du
-- document; remplacez-la au besoin par l'adresse de votre poste.
BEGIN
  DBMS_NETWORK_ACL_ADMIN.APPEND_HOST_ACE(
    host       => '10.0.0.229',
    lower_port => 4000,
    upper_port => 4999,
    ace        => xs$ace_type(privilege_list => xs$name_list('jdwp'),
                              principal_name => UPPER('&app_user'),
                              principal_type => xs_acl.ptype_db));
END;
/

-- Vérifications : le compte (10_utilisateur.sql du cours), puis la règle ACL
-- (document « Configuration du débogueur »). Les droits de GESTIONJEUX se
-- vérifient ensuite connecté comme GESTIONJEUX, avec USER_SYS_PRIVS (étape 2 de
-- raccourci_gestionjeux.sql).
COLUMN username       FORMAT A20
COLUMN profile        FORMAT A15
COLUMN account_status FORMAT A20
COLUMN host           FORMAT A20
SELECT username, profile, account_status, default_tablespace
  FROM dba_users
 WHERE username = UPPER('&app_user');

SELECT HOST,
       LOWER_PORT,
       UPPER_PORT
  FROM DBA_HOST_ACLS;
