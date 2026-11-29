---- CRÉATION DE L'UTILISATEUR GESTIONJEUX (À EXÉCUTER CONNECTÉ COMME SYS) ----
/*
 * Remplace oracle/init/creer_gestionjeux.sql (compte rendu du livrable 3) : on
 * garde tel quel le schéma de base du cours, oracle/init/001_schema_base.sql, et
 * ce script ajoute seulement l'utilisateur du projet. Le tablespace TBS_3GB, le
 * rôle R_APP_3GB et le profil P_COURS_3GB viennent de 001_schema_base.sql : on
 * peut ainsi créer d'autres utilisateurs applicatifs sans les recréer.
 * Modèle : 10_utilisateur.sql et 15_privileges_logger.sql du dépôt 3gb-docker
 * du cours.
 *
 * À exécuter une seule fois, après la création de la base (à refaire après un
 * « docker compose down -v »), connecté comme SYS dans FREEPDB1 :
 *   docker compose exec oracle-db sqlplus "sys/<ORACLE_PASSWORD>@//localhost:1521/FREEPDB1 as sysdba" "@/sql/002_creer_utilisateur.sql"
 * ou dans VS Code, avec la connexion SYS (étape 3 de raccourci_sys.sql).
 * Ne jamais créer les tables, l'API, Logger ou les tests dans SYS : tout va dans
 * GESTIONJEUX.
 */

-- Doivent correspondre à APP_USER et APP_USER_PASSWORD du fichier .env
-- (modèle : .env.example)
DEFINE app_user     = gestionjeux
DEFINE app_password = "MotDePasseJeux"

ALTER SESSION SET CONTAINER = FREEPDB1;

CREATE USER &app_user IDENTIFIED BY &app_password
  DEFAULT TABLESPACE tbs_3gb
  QUOTA UNLIMITED ON tbs_3gb
  PROFILE p_cours_3gb;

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
SELECT username, profile, account_status, default_tablespace
  FROM dba_users
 WHERE username = UPPER('&app_user');

SELECT HOST,
       LOWER_PORT,
       UPPER_PORT
  FROM DBA_HOST_ACLS;
