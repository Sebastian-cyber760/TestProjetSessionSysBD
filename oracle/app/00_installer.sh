#!/usr/bin/env bash
# =====================================================================
# 00_installer.sh - installe la base du projet GESTIONJEUX en une commande
#
# Compte rendu du livrable 3 : « Proposer une installation plus
# automatisée avec le docker compose ». Repris de oracle/app/00_installer.sh
# du dépôt 3gb-docker du cours : même principe (joué DANS le conteneur
# oracle-db, donc même commande sous PowerShell, macOS et Linux; arrêt au
# premier script en erreur), adapté aux scripts de ce projet.
#
#   docker compose exec oracle-db bash /sql/00_installer.sh
#   docker compose restart api
#
# Étapes, dans l'ordre :
#   1. 002_creer_utilisateur.sql (SYS)          sautée si GESTIONJEUX existe
#   2. 003_logger_install.sql    (GESTIONJEUX)  sautée si logger est installé
#                                               (le rejouer viderait le journal)
#   3. utPLSQL                   (SYS)          sautée s'il est installé; sinon,
#                                               installé à partir du dossier
#                                               /tmp/utplsql_source (README, 8.4)
#   4. creer_env.sql             (GESTIONJEUX)  tables, données, API et tests
#
# Les scripts sont d'abord copiés dans /tmp/gestionjeux (sans les fins de
# ligne Windows d'un dépôt cloné sous Windows) : /sql est monté en lecture
# seule, et creer_env.sql doit pouvoir y écrire resultat.log.
# Le script peut être relancé : les étapes déjà faites sont sautées, et
# creer_env.sql recrée les objets du projet et leurs données.
# =====================================================================

set -u

# Doivent correspondre à 002_creer_utilisateur.sql et au fichier .env
APP_USER="gestionjeux"
APP_PASSWORD="MotDePasseJeux"
SYS_PASSWORD="${ORACLE_PASSWORD:?ORACLE_PASSWORD absent du conteneur}"
PDB="//localhost:1521/FREEPDB1"
DOSSIER="/sql"
TRAVAIL="/tmp/gestionjeux"
UTPLSQL="/tmp/utplsql_source"
CNX_SYS="sys/${SYS_PASSWORD}@${PDB} as sysdba"
CNX_APP="${APP_USER}/${APP_PASSWORD}@${PDB}"

# ---------------------------------------------------------------------
# Outils (fonctions jouer et valeur de l'installeur du cours)
# ---------------------------------------------------------------------

titre() {
    echo
    echo "=================================================================="
    echo "==> $1"
    echo "=================================================================="
}

echec() {
    echo
    echo "*** ECHEC : $1"
    echo "*** Corriger le problème, puis relancer la même commande :"
    echo "***     docker compose exec oracle-db bash /sql/00_installer.sh"
    exit 1
}

# Exécute un script de la copie de travail et s'arrête s'il échoue.
# $1 = compte (sys|app), $2 = script
jouer() {
    local compte="$1" fichier="$2" connexion sortie code
    if [ "$compte" = "sys" ]; then connexion="$CNX_SYS"; else connexion="$CNX_APP"; fi
    titre "${fichier}   (${compte})"
    # < /dev/null : sqlplus se termine même si le script n'a pas d'EXIT
    sortie=$(cd "$TRAVAIL" && sqlplus -s -L "$connexion" "@${TRAVAIL}/${fichier}" < /dev/null 2>&1)
    code=$?
    echo "$sortie"
    if [ $code -ne 0 ] || echo "$sortie" | grep -qE '(ORA|PLS|SP2)-[0-9]{4,5}|compilation errors'; then
        echec "erreur dans ${fichier} : lire le message ci-dessus."
    fi
    SORTIE="$sortie"
}

# Retourne la première colonne d'une requête d'une ligne. $1 = connexion
valeur() {
    local connexion="$1" requete="$2"
    sqlplus -s -L "$connexion" 2>/dev/null <<SQL | tr -d '[:space:]'
SET HEADING OFF FEEDBACK OFF PAGESIZE 0
${requete}
EXIT;
SQL
}

# ---------------------------------------------------------------------
# 0. Copie de travail des scripts
# ---------------------------------------------------------------------
titre "Copie des scripts de ${DOSSIER} dans ${TRAVAIL}"
rm -rf "$TRAVAIL" && mkdir -p "$TRAVAIL" && cp -r "$DOSSIER"/. "$TRAVAIL"/ \
    || echec "impossible de copier les scripts dans ${TRAVAIL}."
find "$TRAVAIL" -type f \( -name '*.sql' -o -name '*.pks' -o -name '*.pkb' \) -exec sed -i 's/\r$//' {} +
echo "Scripts copiés."

# ---------------------------------------------------------------------
# 1. Compte GESTIONJEUX (SYS)
# ---------------------------------------------------------------------
existe=$(valeur "$CNX_SYS" "SELECT COUNT(*) FROM dba_users WHERE username = UPPER('${APP_USER}');")
if [ "$existe" = "1" ]; then
    titre "002_creer_utilisateur.sql sauté : le compte ${APP_USER} existe déjà."
elif [ "$existe" = "0" ]; then
    jouer sys 002_creer_utilisateur.sql
else
    echec "connexion SYS impossible (mot de passe ORACLE_PASSWORD du .env, ou base pas encore prête : docker compose ps)."
fi

# ---------------------------------------------------------------------
# 2. Logger (GESTIONJEUX)
# ---------------------------------------------------------------------
logger=$(valeur "$CNX_APP" "SELECT COUNT(*) FROM user_objects WHERE object_name = 'LOGGER' AND object_type = 'PACKAGE BODY' AND status = 'VALID';")
if [ "$logger" = "1" ]; then
    titre "003_logger_install.sql sauté : logger est déjà installé."
elif [ "$logger" = "0" ]; then
    jouer app 003_logger_install.sql
else
    echec "connexion de ${APP_USER} impossible : le mot de passe doit être le même dans .env, 002_creer_utilisateur.sql et le haut de ce script."
fi

# ---------------------------------------------------------------------
# 3. utPLSQL (SYS) : schéma UT3 et synonyme public UT
# ---------------------------------------------------------------------
utplsql=$(valeur "$CNX_SYS" "SELECT COUNT(*) FROM dba_synonyms WHERE owner = 'PUBLIC' AND synonym_name = 'UT';")
if [ "$utplsql" = "1" ]; then
    titre "utPLSQL sauté : il est déjà installé."
elif [ ! -f "${UTPLSQL}/install_headless_with_trigger.sql" ]; then
    echo
    echo "*** utPLSQL n'est pas installé, et son dossier source n'est pas dans le conteneur."
    echo "*** Sur le poste, une seule fois par base (README, section 8.4) :"
    echo "***   1. Télécharger et décompresser utPLSQL.zip (version 3.2.3) :"
    echo "***      https://github.com/utPLSQL/utPLSQL/releases/tag/v.3.2.3"
    echo "***   2. docker compose cp <dossier>/utPLSQL/source oracle-db:${UTPLSQL}"
    echo "***   3. docker compose exec -u root oracle-db chown -R oracle:oinstall ${UTPLSQL}"
    echec "utPLSQL absent."
elif [ ! -w "$UTPLSQL" ]; then
    echo
    echo "*** Le dossier ${UTPLSQL} n'appartient pas à l'usager oracle du conteneur."
    echo "*** Sur le poste : docker compose exec -u root oracle-db chown -R oracle:oinstall ${UTPLSQL}"
    echec "droits du dossier de utPLSQL."
else
    ut3=$(valeur "$CNX_SYS" "SELECT COUNT(*) FROM dba_users WHERE username = 'UT3';")
    if [ "$ut3" = "1" ]; then
        # Schéma UT3 déjà là, mais sans les synonymes publics (installation
        # interrompue) : même correction que le README du dépôt 3gb-docker.
        titre "create_synonyms_and_grants_for_public.sql de utPLSQL   (sys)"
        sortie=$(cd "$UTPLSQL" && sqlplus -s -L "$CNX_SYS" "@create_synonyms_and_grants_for_public.sql" UT3 < /dev/null 2>&1)
    else
        # Document « Installation et utilisation de utPLSQ-framework » : installation
        # comme SYS dans FREEPDB1, à partir du dossier source.
        titre "install_headless_with_trigger.sql de utPLSQL   (sys, une à deux minutes)"
        sortie=$(cd "$UTPLSQL" && sqlplus -s -L "$CNX_SYS" "@install_headless_with_trigger.sql" < /dev/null 2>&1)
    fi
    echo "$sortie" | tail -n 25
    utplsql=$(valeur "$CNX_SYS" "SELECT COUNT(*) FROM dba_synonyms WHERE owner = 'PUBLIC' AND synonym_name = 'UT';")
    [ "$utplsql" = "1" ] || echec "utPLSQL ne s'est pas installé : lire le message ci-dessus."
fi

# ---------------------------------------------------------------------
# 4. Tables, données, API et tests (GESTIONJEUX)
# ---------------------------------------------------------------------
jouer app creer_env.sql
resume=$(echo "$SORTIE" | grep -E '[0-9]+ tests?, [0-9]+ failed, [0-9]+ errored' | tail -n 1)
if [ -z "$resume" ]; then
    echec "aucun résultat de utPLSQL à la fin de creer_env.sql."
fi
if ! echo "$resume" | grep -qE ' 0 failed, 0 errored'; then
    echec "des tests unitaires échouent : ${resume}"
fi

echo
echo "Tests unitaires : ${resume}"
echo "Journal complet dans le conteneur : ${TRAVAIL}/resultat.log"
echo "Pour le copier dans oracle/app/ sur le poste :"
echo "    docker compose cp oracle-db:${TRAVAIL}/resultat.log oracle/app/resultat.log"
echo
echo "Installation terminée. Redémarrer l'API :"
echo "    docker compose restart api"
