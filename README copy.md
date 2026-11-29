# Groupe 1 – Projet de session SysBD

**Système de gestion de jeux vidéo du Groupe 1** : projet de serveur API REST (Node.js et Express) destiné à appeler une API PL/SQL dans une base de données Oracle, avec une interface web. Les packages Oracle sont présents ; les routes CRUD et le frontend restent à finaliser dans la version du 28 novembre 2026.

| | |
|---|---|
| Cours | Système de base de données (420-3GB-BB), automne 2026 |
| Établissement | Collège de Bois-de-Boulogne |
| Équipe | Groupe 1 |
| Tableau de projet | https://github.com/orgs/420-3GB-BB/projects/5 |

---

## 1. Équipe et rôles

| Membre | Utilisateur GitHub |
|---|---|
| Hady Kaba | @HadyKaba-bdeb |
| Maxime Maindron | @Maxbdeb |
| Sami Hassan Naib | @Sami-SNH |
| Sebastian Sanchez Gonzalez | @Sebastian-cyber760 |

Chaque rôle a une seule personne responsable. **Les rôles tournent à chaque sprint (2 semaines)** afin que chaque membre puisse développer ses compétences dans les différentes composantes du projet.

| Rôle | Responsabilité principale | Sprint 1 | Sprint 2 | Sprint 3 | Sprint 4 |
|---|---|---|---|---|---|
| Données | Schéma Oracle, tables, procédures PL/SQL, jeux de test | Maxime | Sebastian | Hady | Sami |
| API | Routes Node.js, validation, codes HTTP | Sebastian | Hady | Sami | Maxime |
| Infrastructure | Docker/Podman, Nginx, variables d'environnement | Hady | Sami | Maxime | Sebastian |
| Intégration et qualité | Révision des Pull Requests, tests, documentation | Sami | Maxime | Sebastian | Hady |

Après le sprint 4, la rotation recommence. Les membres peuvent également s'entraider en fonction des difficultés rencontrées et des besoins du projet.

## 2. Rituels de l'équipe

| Rituel | Quand | Durée | Contenu |
|---|---|---|---|
| Mêlée hebdomadaire | Tous les lundis à 12 h 30 sur Discord | 15 min | Chaque membre présente son avancement, ses prochaines tâches et ses difficultés. |
| Planification de sprint | Un lundi sur deux à 12 h 45 sur Discord | 30 min | Choisir et assigner les tâches des deux prochaines semaines. |
| Révision de fin de sprint | Un vendredi sur deux à 16 h sur Discord | 30 min | Présenter les fonctionnalités réalisées et vérifier leur fonctionnement. |
| Rétrospective | À la suite de la révision, le vendredi à 16 h 30 | 10 min | Identifier les points positifs, les difficultés et les améliorations possibles. |

**Communication :** les membres communiquent principalement sur Discord. Les décisions importantes, les questions techniques et les blocages liés à une tâche sont également documentés dans les Issues GitHub.

**Suivi du projet :** chaque membre met régulièrement à jour ses tâches dans GitHub Projects afin que l'ensemble de l'équipe puisse suivre l'avancement du projet.

**Disponibilité :** des réunions supplémentaires peuvent être organisées en fonction des besoins de l'équipe, notamment avant les remises des livrables.

## 3. Tableau de projet (GitHub Projects)

| Colonne | Signification |
|---|---|
| Backlog | La tâche n'a pas encore commencé. |
| Ready | La tâche est clairement définie et prête à être réalisée. |
| In progress | Un membre de l'équipe travaille actuellement sur la tâche. |
| In review | Le travail est terminé et doit être révisé par un autre membre (Pull Request ouverte). |
| Done | La tâche respecte la definition of done (section 5). |

Chaque membre déplace ses propres cartes. Le tableau est vérifié à chaque mêlée.

## 4. Flux Git

| Branche | Rôle |
|---|---|
| `main` | Version stable et livrable. **Protégée** : aucun push direct. |
| `develop` | Branche d'intégration où le travail de tous se rejoint. C'est la branche par défaut du dépôt. |
| `label/numéro-description` | Une branche par Issue, créée à partir de `develop` et supprimée après la fusion. |

### Règles de l'équipe

1. On crée toujours sa branche à partir de `develop`, jamais de `main`.
2. Toute fusion passe par une Pull Request révisée et approuvée par un coéquipier.
3. `main` est protégée : révision obligatoire, historique linéaire, aucun force push.
4. Une fois la Pull Request fusionnée, on supprime la branche et l'Issue est fermée.
5. On pousse son travail souvent (au moins tous les 3 jours) avec des commits atomiques : un commit = une modification précise.

### Nommer une branche

Format : `label/numéro-issue-description-courte`. Le numéro de l'Issue relie le code à la tâche : on retrouve toujours pourquoi une ligne a été écrite.

| Label | Quand l'utiliser | Exemple de branche |
|---|---|---|
| `feature` | Nouvelle fonctionnalité | `feature/15-api-ajout-jeu` |
| `bugfix` | Correction d'une anomalie | `bugfix/23-erreur-500-liste` |
| `bd` | Schéma Oracle, tables, PL/SQL | `bd/7-table-jeu` |
| `api` | Routes Node.js, validation, codes HTTP | `api/18-get-jeu-par-id` |
| `infra` | Docker/Podman, Nginx, configuration | `infra/8-nginx-reverse-proxy` |
| `doc` | Documentation, README, documents d'analyse | `doc/31-readme-installation` |

### Cycle de vie d'une tâche

```bash
git checkout develop
git pull                                   # partir de la dernière version de develop
git branch bd/7-table-jeu                  # créer la branche de l'Issue #7
git checkout bd/7-table-jeu                # basculer sur cette branche
# ... travailler, puis :
git add <fichiers>
git commit -m "Créer la table JEU et ses contraintes"
git push -u origin bd/7-table-jeu
```

Ensuite, sur GitHub :

1. Ouvrir une Pull Request **vers `develop`** avec `Closes #7` dans la description, puis déplacer la carte dans **In review**.
2. Un coéquipier révise le travail, le commente et l'approuve.
3. Résoudre les conversations, fusionner, puis supprimer la branche. L'Issue se ferme et la carte passe dans **Done**.

Les messages de commit sont à l'infinitif et précis, par exemple : « Ajouter la validation des données ».

## 5. Definition of done (DoD)

Une tâche passe dans **Done** seulement quand tous les critères qui la concernent sont respectés. **Une tâche à 90 % n'est pas terminée.**

### Pour toutes les tâches

- [ ] Tous les critères d'acceptation de l'Issue sont respectés.
- [ ] Le travail fonctionne et a été testé (« ça compile » ne suffit pas).
- [ ] Une Pull Request vers `develop`, contenant `Closes #N`, a été révisée et approuvée par un coéquipier.
- [ ] Toutes les conversations de la Pull Request sont résolues.
- [ ] La branche est fusionnée dans `develop`, puis supprimée.
- [ ] L'Issue est fermée et la carte est dans la colonne **Done**.

### Critères supplémentaires selon le label

**`bd` – base de données et PL/SQL**

- [ ] Les scripts s'exécutent sur une base vide et peuvent être rejoués (suppression puis recréation) : `creer_env.sql` va jusqu'au bout sans erreur.
- [ ] Les clés primaires, les clés étrangères et les contraintes (CHECK, NOT NULL) sont définies et nommées.
- [ ] Les packages compilent sans erreur et chaque fonction ou procédure est documentée avec le gabarit Javadoc (champ `@author` rempli).
- [ ] Le code est instrumenté avec logger.
- [ ] Les tests unitaires utPLSQL du package `<entite>_api_test` passent (`exec_tests.sql`).

**`api` – routes Node.js**

- [ ] La route est testée dans Postman (cas nominal et cas d'erreur) et la collection Postman du dépôt est à jour.
- [ ] Les codes HTTP sont ceux de la Leçon 10 (200, 201, 204, 400, 404, 409, 500) et les réponses sont en JSON.
- [ ] Les valeurs sont passées à Oracle par des variables de liaison (paramètres nommés), jamais par concaténation.
- [ ] Les requêtes et les erreurs sont journalisées (Winston) et une erreur ne fait pas planter le serveur.

**`feature` – fonctionnalité visible**

- [ ] La fonctionnalité marche dans le navigateur et les messages d'erreur sont affichés à l'utilisateur.
- [ ] Les données sont réellement lues ou modifiées dans la base.

**`infra` – infrastructure**

- [ ] `docker compose up -d` (ou l'équivalent Podman) démarre le service sans erreur sur le poste d'un autre membre.
- [ ] Aucun secret n'est dans le dépôt : `.env` est ignoré par Git et `.env.example` est à jour.
- [ ] Le README est mis à jour si la procédure d'installation change.

**`doc` – documentation**

- [ ] Le contenu respecte le gabarit et la grille d'évaluation du livrable.
- [ ] Un coéquipier a relu le contenu et la qualité de la langue.
- [ ] Les sources sont citées, y compris les liens de partage des conversations avec un outil d'IA.

**`bugfix` – correction**

- [ ] Le bogue a été reproduit, puis corrigé.
- [ ] Un test couvre maintenant ce cas.

## 6. Milestones (livrables)

| Milestone | Contenu principal | Échéance |
|---|---|---|
| Analyse préliminaire (livrable #2) | `docs/Equipe01_analysep_l2.docx` : analyse révisée, scripts SQL, besoins de transfert, méthodologie | Semaine 6 |
| Prototype API PL/SQL (livrable #3) | 16 méthodes pour 4 entités, 4 packages de tests, Javadoc, logger, scripts d'installation comme l'exemple `cours.zip` | Semaine 10 (autoévaluation en semaine 9) |
| Serveur API REST (livrable #4) | Serveur Node.js, page web CRUD, tests Postman, documentation finale | Semaine 14 |

## 7. Structure du dépôt

Le dépôt suit le document « Structure du projet » du cours. Le livrable 3 (base de données et API PL/SQL) se trouve dans `oracle/`, organisé comme l'exemple `cours.zip`. Les éléments du livrable 4 sont en cours de réalisation.

```text
backend/                     API Node.js + Express (src/lib/db.js, src/lib/logger.mjs, src/lib/erreurs.mjs, src/server.js, Dockerfile, package.json) – livrable 4
docs/                        Documentation du projet
  Equipe01_analysep_l2.docx  Analyse préliminaire
  annexe-docker-run.md       Prévu, non présent dans la version actuelle
frontend/                    Interface web (index.html, app.js, style.css, api.js, event.js, ui.js) – livrable 4
nginx/                       Proxy inverse (default.conf) – livrable 4
oracle/
  init/
    001_schema_base.sql       Initialisation automatique du schéma de base du cours
  app/
    002_creer_utilisateur.sql  Création du compte GESTIONJEUX (comme SYS)
    raccourci_sys.sql          Commandes à exécuter comme SYS
    raccourci_gestionjeux.sql  Commandes à exécuter comme GESTIONJEUX
    creer_env.sql              Installe tout (tables, données, API, tests) et exécute les tests
    supprimer_objets.sql       Supprime les packages et les tables du projet (logger est gardé)
    01_creation.sql            Tables et contraintes
    02_peuplement.sql          Données initiales
    exec_tests.sql             Exécute les 4 suites de tests
    exemples_appels_api.sql    Démonstration des appels de l'API
    build-doc.sh               Génère la documentation de l'API (Javadoc, markdown, site web)
    05_RESET_MANUEL.sql, 06_verification.sql, 08_audit_final.sql
                               Outils de vérification de l'équipe
    source/                    Packages de l'API (.pks et .pkb)
    test/                      Packages de tests (<entite>_api_test)
    md/                        Documentation markdown produite par build-doc.sh (à ajouter)
    resultat.log               Résultat de creer_env.sql (à ajouter après l'exécution)
.env                         Variables d'environnement réelles (jamais versionné)
.env.example                 Modèle des variables d'environnement – livrable 4
.gitignore                   Fichiers ignorés par Git (.env)
docker-compose.yml           Démarrage de tous les services – livrable 4
README.md                    Ce document
```

## 8. Installation et déploiement

Cette procédure permet à une autre personne (un membre de l'équipe ou le professeur) d'installer le projet à partir de GitHub et d'exécuter ses tests. La section 8.3 couvre la base de données et l'API PL/SQL (livrable 3). La section 8.4 couvre le serveur Node.js, l'interface web et les conteneurs : elle décrit la configuration actuelle et les validations restantes du livrable 4.

### 8.1 Prérequis (une seule fois par poste)

| Outil | Utilité |
|---|---|
| Git | Récupérer le dépôt |
| Docker Desktop ou Podman, avec le conteneur Oracle Database Free | Base de données : hôte `localhost`, port `1521`, service `FREEPDB1` |
| VS Code et l'extension Oracle SQL Developer | Exécuter les scripts SQL avec le bouton **execute script** |
| logger 3.1.1 | Journalisation du code PL/SQL (installé dans GESTIONJEUX à la section 8.3) |
| utPLSQL | Tests unitaires PL/SQL (installé comme SYS dans FREEPDB1 à la section 8.3) |
| node, plsql-md-doc et MkDocs (Python 3) | Générer la documentation de l'API à partir de la Javadoc (`build-doc.sh`) |
| Node.js | Serveur API REST (livrable 4) |

### 8.2 Récupérer le projet

```bash
git clone https://github.com/420-3GB-BB/Projet-session-Groupe-1.git
cd Projet-session-Groupe-1
git checkout main             # version stable et livrable (develop = intégration en cours)
```

### 8.3 Base de données et API PL/SQL (livrable 3)

Avant cette section, copier `.env.example` vers `.env`, configurer les identifiants et démarrer Oracle depuis la racine du dépôt avec `docker compose up -d oracle-db`. Attendre que `docker compose ps` indique que la base est saine (healthy).

Toutes les commandes de cette section se trouvent aussi dans `oracle/app/raccourci_sys.sql` et `oracle/app/raccourci_gestionjeux.sql`. Dans VS Code, sélectionner les lignes, puis les exécuter ensemble avec le bouton **execute script** (document « Installation et utilisation de Logger »). Remplacer les chemins par ceux de votre poste.

1. **Installer utPLSQL** (une seule fois par poste), selon le document « Installation et utilisation de utPLSQ-framework ». Connecté comme **SYS** (rôle SYSDBA) :

   ```sql
   ALTER SESSION SET CONTAINER = FREEPDB1;
   cd "C:\chemin\vers\utPLSQL\source"
   @install_headless_with_trigger.sql
   ```

2. **Créer l'utilisateur GESTIONJEUX** (une seule fois par base).

   Lors du premier démarrage du conteneur Oracle, `oracle/init/001_schema_base.sql` est exécuté automatiquement. Il crée le tablespace `TBS_3GB`, le rôle `R_APP_3GB` et le profil `P_COURS_3GB`. Ne pas le rejouer si ces objets existent déjà.

   Dans `oracle/app/002_creer_utilisateur.sql`, adapter `DEFINE app_user` et `DEFINE app_password` aux valeurs `APP_USER` et `APP_USER_PASSWORD` du fichier `.env`. Ne jamais publier un véritable mot de passe. Adapter au besoin l'adresse du débogueur.

   Connecté comme **SYS (SYSDBA)** dans FREEPDB1 :

   ```sql
   ALTER SESSION SET CONTAINER = FREEPDB1;
   cd "C:\chemin\vers\le\depot\oracle\app"
   @002_creer_utilisateur.sql
   ```

   Créer ensuite une connexion VS Code pour **GESTIONJEUX** (hôte localhost, port ORACLE_PORT, service FREEPDB1). Toutes les étapes suivantes se font avec cette connexion, jamais avec SYS.

3. **Installer logger 3.1.1 dans GESTIONJEUX** (une seule fois), selon le document « Installation et utilisation de Logger » :

   ```sql
   cd "C:\chemin\vers\logger_3.1.1"
   @logger_install.sql
   ```

4. **Vérifier utPLSQL et les droits du débogueur** :

   ```sql
   select substr(ut.version(),1,60) as ut_version from dual;
   SELECT * FROM USER_SYS_PRIVS WHERE PRIVILEGE LIKE 'DEBUG%';
   ```

5. **Créer l'environnement et exécuter les tests** :

   ```sql
   cd "C:\chemin\vers\le\depot\oracle\app"
   @@creer_env.sql
   ```

   Le script vérifie que logger et utPLSQL sont présents, supprime les objets du projet (logger est gardé), crée les tables, insère les données initiales, compile `api_erreurs`, les 4 packages d'API et les 4 packages de tests, puis exécute les tests. Tout ce qu'il affiche est aussi écrit dans `oracle/app/resultat.log`. Il peut être relancé dans un environnement de développement ou de test. **Attention : il supprime et recrée les objets applicatifs et leurs données.**

6. **Vérifier `resultat.log`** :

   - au début, les deux rangées de `LOGGER` (statut `VALID`) et la version de utPLSQL (`UT_VERSION`);
   - le statut `VALID` pour `LOGGER`, `API_ERREURS`, les 4 packages d'API et les 4 packages de tests;
   - aucune rangée dans la liste des erreurs de compilation (`user_errors`);
   - résultat attendu à la fin du rapport utPLSQL : `44 tests, 0 failed, 0 errored, 0 disabled, 0 warning(s)`. Confirmer ce résultat par une exécution réelle.

Commandes utiles ensuite (connecté comme GESTIONJEUX, dans le dossier `oracle/app/`) :

| Commande | Utilité |
|---|---|
| `@@exec_tests.sql` | Réexécuter seulement les tests unitaires |
| `@@exemples_appels_api.sql` | Démontrer les appels de l'API et ses erreurs (les changements sont annulés à la fin) |
| `SELECT id, logger_level, scope, text FROM logger_logs ORDER BY id DESC;` | Lire les traces de logger, les plus récentes en premier |

**Documentation de l'API (Javadoc)** : `oracle/app/build-doc.sh` génère les fichiers markdown du répertoire `oracle/app/md/` avec plsql-md-doc, puis le site web avec MkDocs, selon le document « Génération de sites de documentation à partir de la JavaDoc ». Avant la première utilisation : installer plsql-md-doc et MkDocs, créer l'entrée `gestionjeux` dans le fichier `config.json` de plsql-md-doc (source : `oracle/app/source`; sortie : `oracle/app/md`), puis remplacer les chemins du script.

### 8.4 Serveur API REST, interface web et conteneurs (livrable 4)

Le fichier `docker-compose.yml` définit trois services : `oracle-db`, `api` et `web` (Nginx). La configuration suivante correspond aux fichiers du dépôt ; son fonctionnement complet doit être validé sur un autre poste.

1. Depuis la racine du dépôt, copier le modèle de configuration si ce n'est pas déjà fait :

   ```powershell
   Copy-Item .env.example .env
   ```

   Sous Linux ou macOS : `cp .env.example .env`.

   Configurer `ORACLE_PASSWORD`, `APP_USER`, `APP_USER_PASSWORD`, `ORACLE_PORT`, `API_PORT` et `WEB_PORT`. Ne jamais versionner `.env`. Le compte applicatif doit correspondre à celui créé à la section 8.3.

2. Si Oracle n'est pas encore initialisé, suivre la section 8.3 avant de démarrer l'API. Puis lancer :

   ```bash
   docker compose up -d --build
   docker compose ps
   ```

   Pour Podman, utiliser les commandes Compose équivalentes si le fournisseur Compose installé prend en charge cette configuration.

3. Vérifier les services (ports par défaut) :

   | Service | Adresse |
   |---|---|
   | Oracle (depuis le poste) | localhost:1521/FREEPDB1 |
   | API REST | http://localhost:3010 |
   | Interface web | http://localhost:8080 |
   | Santé API directe | http://localhost:3010/api/sante |
   | Santé API via Nginx | http://localhost:8080/api/sante |

   Dans le réseau des conteneurs, Node.js utilise `oracle-db:1521/FREEPDB1`, et non localhost. La route `/api/sante` doit retourner un statut `ok` et confirmer que le compte Oracle utilisé est GESTIONJEUX.

4. Consulter les journaux et arrêter les services au besoin :

   ```bash
   docker compose logs -f api
   docker compose logs oracle-db
   docker compose down
   ```

   Winston écrit également dans `backend/logs/serveur.log`. Les données Oracle sont conservées après `docker compose down`. **Ne pas utiliser `docker compose down -v` sauf pour une remise à zéro volontaire : cette commande supprime le volume de données.**

   En développement, `docker compose watch` permet de synchroniser les modifications du backend avec le conteneur.

5. Tests REST et interface : les routes CRUD, les fichiers du frontend et la collection Postman restent à finaliser dans la version inspectée. Après leur intégration, importer la collection dans Postman, configurer l'adresse de l'API, exécuter les cas nominaux et les cas d'erreur, puis vérifier les modifications dans Oracle. Ajouter au README le chemin réel de la collection et les résultats obtenus.

### 8.5 Problèmes fréquents

| Message ou symptôme | Solution |
|---|---|
| Aucune rangée `LOGGER` au début de `resultat.log` | logger n'est pas installé dans GESTIONJEUX : refaire l'étape 3 de la section 8.3, connecté comme GESTIONJEUX. |
| Une erreur à la requête `ut_version` au début de `resultat.log` | utPLSQL n'est pas installé : refaire l'étape 1 de la section 8.3, connecté comme SYS. |
| `resultat.log` n'est pas créé, ou un script appelé avec `@@` est introuvable | La commande `cd` ne vise pas le dossier `oracle/app/` du dépôt. |
| Une seule instruction s'exécute | Sélectionner les lignes, puis les exécuter ensemble avec le bouton **execute script**, comme indiqué au début de la section 8.3. |

### 8.6 Version de l’image Oracle

Le fichier Compose utilise par défaut `23.26.3-slim`. Si le volume existant a été créé avec `23.26.2`, définir `ORACLE_TAG=23.26.2-slim` dans `.env`, conformément aux commentaires du fichier Compose. Ne pas supprimer le volume pour résoudre un problème de version sans sauvegarde préalable.
