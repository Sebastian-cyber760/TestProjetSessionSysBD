# Groupe 1 – Projet de session SysBD

**Système de gestion de jeux vidéo du Groupe 1** : serveur API REST (Node.js et Express) qui appelle une API PL/SQL dans une base de données Oracle, avec une interface web.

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
| Infrastructure | Docker, Nginx, variables d'environnement | Hady | Sami | Maxime | Sebastian |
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

Chaque tâche est une Issue détaillée, qui représente quelques heures de travail, assignée à **une seule personne** et rattachée à un milestone (Leçon 04). Par exemple, au lieu d'une Issue « Ajouter les scripts PL/SQL », on crée « Créer le package jeu_api » (assignée à un membre) et « Créer le package concepteur_api » (assignée à un autre).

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
| `infra` | Docker, Nginx, configuration | `infra/8-nginx-reverse-proxy` |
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

- [ ] Les scripts s'exécutent sur une base vide et peuvent être rejoués (suppression puis recréation) : `install.sql` va jusqu'au bout sans erreur.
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

- [ ] `docker compose up -d --build` démarre les trois conteneurs sans erreur sur le poste d'un autre membre.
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

Chaque milestone existe dans GitHub (onglet **Issues**, puis **Milestones**) avec sa date cible, et regroupe les Issues du livrable (Leçon 04).

| Milestone | Contenu principal | Échéance |
|---|---|---|
| Analyse préliminaire (livrable #2) | `docs/Equipe01_analysep_l2.docx` : besoins, exigences, modèle de données, besoins de transfert, cas d'utilisation et écrans des pages web (version finale révisée le 29 novembre, mise à jour le 1er décembre) | Semaine 6 |
| Prototype API PL/SQL (livrable #3) | 16 méthodes pour 4 entités, 4 packages de tests, Javadoc, logger, scripts d'installation comme l'exemple `cours.zip` | Semaine 10 (autoévaluation en semaine 9) |
| Corrections du livrable #3 | Corrections du compte rendu : tests unitaires, utilisateur `utilisateur.sql`, conteneurs Docker, installation par `install.sql` selon le rendu attendu de l'enseignante (section 8.4), organisation GitHub | Semaine 14 |
| Serveur API REST (livrable #4) | Serveur Node.js, pages web CRUD (une par entité), tests Postman, documentation finale, présentation | Semaine 14 |

## 7. Structure du dépôt

Le dépôt suit la page « Structure du projet » du document « Description du projet » et le dépôt d'exemple `3gb-docker` du cours : trois conteneurs Docker (Oracle, API Node.js et nginx) décrits dans `docker-compose.yml`. Le livrable 3 (base de données et API PL/SQL) se trouve dans `oracle/`, organisé selon le « Rendu attendu » de l'enseignante (`install.sql` et l'ordre d'exécution de la section 8.4). Le livrable 4 comprend le serveur API REST (`backend/`), les pages web de gestion des jeux, des genres, des concepteurs et des plateformes (`frontend/`) et la collection Postman (`postman/`). Les éléments marqués « produit par » n'apparaissent qu'après l'exécution du script indiqué.

```text
backend/                       API Node.js + Express (conteneur api)
  Dockerfile                   Image de l'API (node, npm ci, démarrage sans --watch)
  package.json                 Dépendances, versions exactes
  package-lock.json            Versions verrouillées (npm ci)
  logs/                        serveur.log de Winston, visible sur le poste (non versionné)
  src/
    server.js                  Express : middlewares, /api/sante, routeurs du projet, 404, erreurs
    lib/db.js                  Pool de connexions Oracle (node-oracledb, mode Thin), 10 tentatives au démarrage
    lib/logger.mjs             Journalisation Winston
    lib/erreurs.mjs            Erreurs au format JSON:API
    middlewares/journalRequetes.mjs
                               Trace de chaque requête (méthode, adresse, code retour, durée)
    routes/                    Un routeur par entité (jeux, genres, concepteurs, plateformes)
    controllers/               Lecture de la requête et réponse HTTP, un fichier par entité
    controllers/validation.mjs Validation de la forme des données (identifiant, pagination, types, dates)
    donnees/                   Appels des fonctions PL/SQL, un fichier par entité (<entite>DB.mjs)
    donnees/oracleApi.mjs      Appel d'une fonction PL/SQL et traduction des erreurs -20001, -20002 et -20003
docs/                          Documentation du projet
  Equipe01_analysep_l2.docx    Analyse préliminaire
  Presentation_Gestion_Jeux_Video.pptx
                               Présentation du projet
frontend/                      Pages web, une par entité, chacune dans son sous-répertoire, servies par nginx (Leçon 12, diapo 6)
  index.html                   Entrée du site (http://localhost:8080) : redirige vers jeux/
  jeux/index.html              Structure de la page des jeux (http://localhost:8080/jeux/)
  genres/index.html, concepteurs/index.html, plateformes/index.html
                               Structure des pages des autres entités (même modèle; menu commun aux 4 pages)
  style.css                    Présentation visuelle (commune aux 4 pages)
  api.js                       Communication avec l'API (fetch vers /api/jeux, /api/genres, /api/concepteurs, /api/plateformes)
  ui.js                        Affichage : messages, erreurs, formulaire, liste
  event.js                     Gestion des événements et coordination (page des jeux, puis pages des autres entités)
  app.js                       Initialisation : configuration de chaque entité et références au DOM
nginx/
  default.conf                 Fichiers statiques de frontend/ et relais /api/ vers le conteneur api
postman/
  GestionJeux.postman_collection.json
                               Tests de l'API : 66 requêtes, cas nominaux et cas d'erreur (section 8.8)
oracle/                        Monté dans le conteneur Oracle sous /sql (section 8.4)
  init/                        Joué AUTOMATIQUEMENT, une seule fois, à la création de la base
    001_schema_base.sql        Initialisation de l'environnement Oracle : tablespace TBS_3GB, rôle R_APP_3GB, profil P_COURS_3GB
  logger/
    logger_install.sql         Installe logger 3.1.1 (repris de 3gb-docker; étape 2 de install.sql)
  app/
    install.sql                Lancé à la main : exécute les scripts ci-dessous dans le bon ordre (section 8.4)
    utilisateur.sql            Compte GESTIONJEUX et ses privilèges (étape 1, comme SYSTEM)
    schema_applicatif.sql      Tables et contraintes : clés, NOT NULL, UNIQUE et CHECK (étape 3)
    packages/                  Packages de l'API : spécifications .pks (étape 4) et corps .pkb (étape 5)
    insert_data.sql            Données initiales (étape 6)
    packages_tests/            Packages de tests <entite>_api_test, .pks et .pkb (étape 7)
    exec_tests.sql             Exécute les 4 suites de tests (fin de install.sql)
    99_verification.sql        Vérification de l'environnement (modèle : 99_verification.sql de 3gb-docker)
    raccourci_sys.sql          Commandes à exécuter comme SYS dans VS Code (installation de utPLSQL)
    raccourci_gestionjeux.sql  Commandes à exécuter comme GESTIONJEUX dans VS Code (vérifications, tests)
    exemples_appels_api.sql    Démonstration des appels de l'API
    build-doc.sh               Génère la documentation de l'API (Javadoc, markdown, site web)
    05_RESET_MANUEL.sql, 06_verification.sql, 08_audit_final.sql
                               Outils de vérification de l'équipe
    md/                        Documentation markdown (produit par build-doc.sh)
.env                           Variables d'environnement réelles (jamais versionné)
.env.example                   Modèle du fichier .env (à copier en .env)
.gitattributes                 Fins de ligne LF pour les scripts .sh, .sql, .pks et .pkb (joués dans le conteneur Linux)
.gitignore                     Fichiers ignorés par Git (.env, node_modules, journaux)
docker-compose.yml             Les trois conteneurs, leur réseau et le volume de la base
README.md                      Ce document
```

## 8. Installation et déploiement

Cette procédure permet à une autre personne (un membre de l'équipe ou l'enseignante) d'installer le projet à partir de GitHub et d'exécuter ses tests. Elle suit le README du dépôt `3gb-docker` du cours et le « Rendu attendu » du projet donné par l'enseignante (script `install.sql`). La section 8.4 couvre la base de données, l'API PL/SQL (livrable 3) et le déploiement de l'API; la section 8.8 couvre le serveur API REST, la collection Postman et l'interface web (livrable 4).

### 8.1 Architecture : trois conteneurs

```text
        POSTE                                 RÉSEAU DOCKER « gestionjeux-net »
                                    ┌──────────────────────────────────────┐
 Navigateur ──── :8080 ────────────►│  web (nginx)                         │
                                    │    /        → fichiers de frontend/  │
                                    │    /api/    → relais vers api:3010   │
                                    │                    │                 │
 Postman ─────── :3010 ────────────►│  api (Node.js + node-oracledb)       │
                                    │                    │                 │
                                    │                    ▼                 │
 VS Code ─────── :1521 ────────────►│  oracle-db (Oracle 23ai Free)        │
                                    │    service FREEPDB1                  │
                                    │    schéma GESTIONJEUX                │
                                    └──────────────────────────────────────┘
```

| Service | Conteneur | Image | Port du poste | Rôle |
|---|---|---|---|---|
| `oracle-db` | `gestionjeux-oracle` | `gvenzl/oracle-free` (23.26.3-slim) | 1521 | Base Oracle (service `FREEPDB1`) : schéma GESTIONJEUX, logger, utPLSQL. Les données sont gardées dans le volume `oracle-data`. |
| `api` | `gestionjeux-api` | construite à partir de `backend/Dockerfile` | 3010 | Serveur API REST (Express). Il se connecte à Oracle avec `APP_USER` et `APP_USER_PASSWORD` du fichier `.env`. |
| `web` | `gestionjeux-web` | `nginx` (1.30.6-alpine) | 8080 | Sert les fichiers de `frontend/` et relaie les appels `/api/...` vers le conteneur `api`. |

| Question | Réponse |
|---|---|
| Depuis le **navigateur**, quelle adresse? | `http://localhost:8080` : le navigateur parle seulement à nginx. |
| Depuis le **code Node**, quelle adresse pour Oracle? | `oracle-db:1521/FREEPDB1` : le nom du service, jamais `localhost`. |
| Depuis **Postman** ou **VS Code**? | `localhost:3010` (API) et `localhost:1521` (Oracle) : ce sont des ports publiés sur le poste. |

Les ports sont publiés sur `127.0.0.1` seulement : ils ne sont pas accessibles depuis le réseau du collège.

### 8.2 Prérequis (une seule fois par poste)

| Outil | Utilité |
|---|---|
| Git | Récupérer le dépôt |
| Docker Desktop (version récente, démarré, au moins 4 Go de mémoire) | Les trois conteneurs. Sous Windows : WSL 2 (voir ci-dessous). |
| VS Code et l'extension Oracle SQL Developer | Installer utPLSQL (section 8.4, étape 1) et exécuter des scripts SQL avec le bouton **execute script** au quotidien |
| logger 3.1.1 | Journalisation du code PL/SQL. Fourni dans le dépôt (`oracle/logger/logger_install.sql`) et installé dans GESTIONJEUX par `install.sql` (section 8.4, étape 2) : rien à télécharger. |
| utPLSQL 3.2.3 (`utPLSQL.zip`) | Tests unitaires PL/SQL. À télécharger : installé une fois comme SYS dans FREEPDB1, dans VS Code (section 8.4, étape 1). |
| Postman | Exécuter la collection de tests de l'API (section 8.8, document « Utilisation de Postman ») |
| node, plsql-md-doc et MkDocs (Python 3) | Générer la documentation de l'API à partir de la Javadoc (`build-doc.sh`) |

Node.js n'a pas besoin d'être installé pour exécuter l'API : elle tourne dans son conteneur, qui contient sa propre version de Node (image `node:24.22.3-alpine`). Sur le poste, Node sert seulement à `build-doc.sh`.

**Windows : WSL 2** (document « Docker WSL sous Windows ») : exécuter `wsl --install`, redémarrer Windows, puis vérifier avec `wsl -l -v`. Dans Docker Desktop, activer **Use the WSL 2 based engine** et l'intégration avec Ubuntu, puis tester avec `docker run hello-world`.

Vérifier Docker :

```bash
docker --version
docker compose version
```

### 8.3 Démarrer les conteneurs

```bash
git clone https://github.com/420-3GB-BB/Projet-session-Groupe-1.git   # ou l'adresse du bouton « Code » du dépôt
cd Projet-session-Groupe-1
git checkout main                 # version stable et livrable (develop = intégration en cours)
cp .env.example .env              # Windows : copy .env.example .env
docker compose up -d --build      # télécharge les images, construit l'API, démarre les 3 conteneurs
```

Au premier démarrage, Oracle crée la base : comptez 2 à 4 minutes. Suivez la progression, puis vérifiez l'état des services :

```bash
docker compose logs -f oracle-db  # attendre la ligne « DATABASE IS READY TO USE! » (Ctrl-C pour quitter)
docker compose ps                 # gestionjeux-oracle doit afficher « (healthy) »
```

À la création de la base, le conteneur Oracle joue **tout seul** `oracle/init/001_schema_base.sql` (tablespace `TBS_3GB`, rôle `R_APP_3GB` et profil `P_COURS_3GB`). Ce script ne se rejoue jamais tant que le volume `oracle-data` existe. Rien d'autre n'est installé : ni le compte GESTIONJEUX, ni logger, ni utPLSQL. Ils s'installent avec les commandes de la section 8.4. Le conteneur `api` attend que la base soit prête (`healthcheck` et `depends_on` dans `docker-compose.yml`).

À cette étape, `gestionjeux-api` n'est pas encore *healthy* : le compte GESTIONJEUX n'existe pas encore (section 8.4). L'API fait 10 tentatives de connexion, à 5 secondes d'intervalle, puis s'arrête; Docker la relance (`restart: unless-stopped`) jusqu'à ce que le compte existe.

> Si un ancien conteneur Oracle (créé avec `docker run`) occupe déjà le port 1521 (`docker ps` affiche les conteneurs démarrés), changez la valeur de `ORACLE_PORT` dans `.env`, puis relancez `docker compose up -d`; les connexions VS Code utilisent alors ce nouveau port. Les objets de GESTIONJEUX doivent ensuite être installés dans la nouvelle base (section 8.4).

### 8.4 Base de données, API PL/SQL et déploiement (rendu attendu)

L'installation suit le « Rendu attendu » du projet donné par l'enseignante : le script `oracle/app/install.sql`, lancé à la main, exécute les autres scripts dans le bon ordre. Le dossier `oracle/` du dépôt est monté sous `/sql` dans le conteneur Oracle (`docker-compose.yml`) : `install.sql` y appelle chaque script par son chemin complet (`@/sql/app/...` et `@/sql/logger/...`), exactement comme l'exemple de l'enseignante.

| Ordre | Script | Responsabilité | Compte |
|---|---|---|---|
| 1 | `app/utilisateur.sql` | Crée le compte propriétaire du schéma (GESTIONJEUX) et lui attribue les privilèges nécessaires | SYSTEM |
| 2 | `logger/logger_install.sql` | Installe logger 3.1.1 | GESTIONJEUX |
| 3 | `app/schema_applicatif.sql` | Crée les tables et leurs contraintes (après avoir supprimé celles d'une installation précédente) | GESTIONJEUX |
| 4 | `app/packages/*.pks` | Spécifications : `api_erreurs` et les 4 packages d'API | GESTIONJEUX |
| 5 | `app/packages/*.pkb` | Corps des 4 packages d'API | GESTIONJEUX |
| 6 | `app/insert_data.sql` | Insère les données initiales | GESTIONJEUX |
| 7 | `app/packages_tests/*.pks` et `*.pkb`, puis `app/exec_tests.sql` | Compile les 4 packages de tests utPLSQL, puis exécute les 44 tests | GESTIONJEUX |

Une base neuve ne contient ni le compte GESTIONJEUX, ni logger, ni utPLSQL (section 8.3) : les étapes ci-dessous les installent. Les commandes `docker compose` se lancent dans un terminal, à la racine du dépôt; elles sont les mêmes sous PowerShell, macOS et Linux. Les mots de passe sont ceux de `.env.example` : `ORACLE_PASSWORD` pour `system` et `sys`, `APP_USER_PASSWORD` pour `gestionjeux`.

1. **Installer utPLSQL** dans VS Code (une seule fois par base, **avant** `install.sql`, qui compile et exécute les tests), selon le document « Installation et utilisation de utPLSQ-framework ». Téléchargez `utPLSQL.zip` depuis <https://github.com/utPLSQL/utPLSQL/releases/tag/v.3.2.3> (version 3.2.3; attention au point dans `v.3.2.3`), puis décompressez-le. Connecté comme **SYS** (rôle SYSDBA; hôte `localhost`, port `1521`, service `FREEPDB1`; mot de passe `ORACLE_PASSWORD`), exécutez les deux lignes ensemble avec le bouton **execute script**, avec le chemin du dossier `source` décompressé :

   ```sql
   cd "C:\chemin\vers\utPLSQL\source"
   @install_headless_with_trigger.sql
   ```

2. **Installer la base du projet** (compte, logger, tables, packages, données et tests), dans un terminal :

   ```bash
   docker compose exec oracle-db sqlplus "system/Oracle3GB_2026@//localhost:1521/FREEPDB1" "@/sql/app/install.sql"
   ```

   `install.sql` exécute l'étape 1 du tableau comme SYSTEM, puis se connecte comme GESTIONJEUX (`CONNECT`) pour les étapes 2 à 7. Résultat attendu, à la fin : 19 rangées au statut `VALID` (la spécification de `api_erreurs`, qui n'a pas de corps, puis la spécification et le corps de logger, des 4 packages d'API et des 4 packages de tests), aucune erreur de compilation (`no rows selected`), puis `44 tests, 0 failed, 0 errored, 0 disabled, 0 warning(s)`. Il peut être relancé autant de fois que nécessaire, par exemple après la modification d'un script : le compte existant est gardé, logger est réinstallé et les tables sont recréées. **Attention : il remet les données de départ.**

   Pendant l'installation de logger, le message `Warning: Trigger created with compilation errors.` est normal : le trigger `biu_logger_prefs` dépend du package LOGGER, qui n'est pas encore créé à ce moment-là. Le script de logger le recompile plus loin (ligne `Recompile biu_logger_prefs after logger.pkb`), et la vérification des erreurs de compilation, à la fin, ne montre aucune rangée.

3. **Redémarrer l'API**, pour qu'elle se connecte tout de suite avec le compte GESTIONJEUX (section 8.3) et qu'elle utilise les packages recompilés :

   ```bash
   docker compose restart api
   ```

4. **Vérifier l'environnement** :

   ```bash
   docker compose exec oracle-db sqlplus -s "gestionjeux/MotDePasseJeux@//localhost:1521/FREEPDB1" "@/sql/app/99_verification.sql"
   ```

   Attendu : PDB `FREEPDB1`, usager `GESTIONJEUX`, 10 tables du projet, 4 lignes dans JEU et aucun package invalide.

**Déployer l'API** après une modification de `backend/` qui touche l'image (par exemple une nouvelle dépendance dans `package.json`) : reconstruire l'image sans cache, relancer les conteneurs, puis vérifier qu'une dépendance (ici `cors`) est bien installée dans l'image.

```bash
docker compose build --no-cache api
docker compose up -d
docker compose exec api ls /app/node_modules/cors
```

Notes :

- **Repartir d'une base neuve** (sans compte, logger ni utPLSQL), par exemple pour vérifier toute l'installation : `docker compose down -v` (**efface toutes les données de la base**), puis `docker compose up -d --build` et l'attente de la section 8.3, puis les étapes 1 à 4 ci-dessus.
- Le compte, logger et utPLSQL sont gardés dans le volume `oracle-data` : ils survivent aux redémarrages et à `docker compose down`, mais pas à `docker compose down -v`. L'étape 1 ne se fait donc qu'une fois par base.
- Si vous changez les mots de passe du `.env`, changez-les aussi dans les commandes ci-dessus, dans les deux lignes `CONNECT` de `install.sql` et dans `utilisateur.sql` (`DEFINE app_user` et `DEFINE app_password`). Au besoin, remplacez aussi l'adresse `host` de la règle du débogueur dans `utilisateur.sql` avant l'étape 2 (document « Configuration du débogueur »).
- `install.sql` utilise les chemins du conteneur (`/sql/...`) : il se lance avec `docker compose exec`, pas dans VS Code. Dans VS Code, `oracle/app/raccourci_sys.sql` (installation de utPLSQL) et `oracle/app/raccourci_gestionjeux.sql` (vérifications et tests) reprennent l'idée des raccourcis de l'exemple `cours.zip`.

Commandes utiles dans VS Code (connecté comme GESTIONJEUX, après `cd` vers le dossier `oracle/app/` du dépôt) :

| Commande | Utilité |
|---|---|
| `@@exec_tests.sql` | Réexécuter seulement les tests unitaires |
| `@@exemples_appels_api.sql` | Démontrer les appels de l'API et ses erreurs (les changements sont annulés à la fin) |
| `SELECT id, logger_level, scope, text FROM logger_logs ORDER BY id DESC;` | Lire les traces de logger, les plus récentes en premier |

**Documentation de l'API (Javadoc)** : `oracle/app/build-doc.sh` génère les fichiers markdown du répertoire `oracle/app/md/` avec plsql-md-doc, puis le site web avec MkDocs, selon le document « Génération de sites de documentation à partir de la JavaDoc ». Avant la première utilisation : installer plsql-md-doc et MkDocs, créer l'entrée `gestionjeux` dans le fichier `config.json` de plsql-md-doc (source : `oracle/app/packages`; sortie : `oracle/app/md`), puis remplacer les chemins du script.

### 8.5 Valider la chaîne complète

Une fois `install.sql` exécuté et l'API redémarrée (section 8.4, étapes 2 et 3) :

```bash
docker compose ps                            # les 3 conteneurs « (healthy) » (environ une minute pour l'API)
curl.exe http://localhost:3010/api/sante     # l'API parle à Oracle (macOS et Linux : curl)
curl.exe http://localhost:8080/api/sante     # la même réponse, mais relayée par nginx
```

Résultat attendu : `{"statut":"ok","oracle":{...,"PDB":"FREEPDB1","USAGER":"GESTIONJEUX"}}`. Si le premier appel fonctionne et pas le second, le problème est dans `nginx/default.conf`. La même vérification se fait dans Postman : `GET http://localhost:3010/api/sante`.

Ouvrir ensuite `http://localhost:8080` dans le navigateur : il redirige vers la page « Gestion des jeux vidéo » (`http://localhost:8080/jeux/`), qui affiche les 4 jeux de `insert_data.sql`; son menu mène aux pages des genres, des concepteurs et des plateformes (section 8.8).

**Santé des conteneurs et redémarrage automatique** (`docker-compose.yml`) :

| Service | Vérification de santé (`healthcheck`) | Redémarrage |
|---|---|---|
| `oracle-db` | `healthcheck.sh` de l'image : la base accepte les connexions | `restart: unless-stopped` |
| `api` | `GET /api/sante` répond 200 : Node fonctionne **et** Oracle répond | `restart: unless-stopped` |
| `web` | nginx sert la page d'accueil | `restart: unless-stopped` |

- L'API démarre seulement quand `oracle-db` est *healthy* (`depends_on` avec `condition: service_healthy`). Au démarrage, elle fait jusqu'à 10 tentatives de connexion à Oracle, à 5 secondes d'intervalle (`initPool` dans `backend/src/lib/db.js`).
- nginx démarre dès que l'API est lancée (`condition: service_started`) : si l'API ne répond pas, il renvoie une erreur 502 en JSON plutôt que rien du tout.
- Si Node s'arrête (par exemple, Oracle reste injoignable après les 10 tentatives), le conteneur s'arrête et Docker le relance. C'est pourquoi l'image démarre `node src/server.js` sans `--watch`.
- Docker ne relance pas un conteneur seulement parce qu'il est *unhealthy* : c'est l'arrêt du processus qui déclenche le redémarrage. Un conteneur arrêté avec `docker compose stop` ou `docker compose down` n'est pas relancé.

### 8.6 Travailler au quotidien

Au début de chaque séance, Docker Desktop démarré, lancer dans un terminal qu'on laisse ouvert :

```bash
docker compose watch
```

Cette commande démarre les conteneurs arrêtés, puis copie dans le conteneur `api` chaque fichier modifié de `backend/src` et redémarre ce conteneur (action `sync+restart`). Ctrl-C arrête la synchronisation, pas les conteneurs.

| Ce que vous modifiez | Ce qu'il faut faire |
|---|---|
| `frontend/*.html`, `frontend/*/index.html`, `*.js`, `*.css` | Rien : rafraîchir le navigateur |
| `backend/src/*.js`, `*.mjs` | Rien, si `docker compose watch` tourne |
| `backend/package.json` (nouvelle dépendance) | `docker compose build --no-cache api`, puis `docker compose up -d` (section 8.4, « Déployer l'API ») |
| `nginx/default.conf` | `docker compose restart web` |
| Un script de `oracle/app/` ou de `oracle/logger/` | Relancer l'étape 2 de la section 8.4 (`install.sql`), qui recrée les tables et les packages et remet les données de départ, puis `docker compose restart api` |
| `.env` | `docker compose up -d` (recrée les conteneurs) |
| Après un `git pull` | `docker compose up -d --build`, puis `docker compose watch` |

| Commande | Utilité |
|---|---|
| `docker compose ps` | État et santé (*healthy*) des 3 conteneurs |
| `docker compose logs -f api` | Journal de l'API en direct (aussi dans `backend/logs/serveur.log`) |
| `docker compose logs -f web` | Journal de nginx (accès et erreurs) |
| `docker compose exec api sh` | Terminal dans le conteneur Node |
| `docker compose restart api` | Redémarrer un seul service |
| `docker compose down` | Arrêter les conteneurs : **les données de la base sont gardées** |
| `docker compose down -v` | Arrêter **et effacer la base** : au prochain `docker compose up -d`, la base est neuve (ni compte, ni logger, ni utPLSQL) et il faut refaire toute la section 8.4 |

### 8.7 Problèmes fréquents

| Message ou symptôme | Solution |
|---|---|
| `port is already allocated` ou `address already in use` | Un autre programme, ou un ancien conteneur Oracle, occupe le port 1521, 3010 ou 8080. Changer `ORACLE_PORT`, `API_PORT` ou `WEB_PORT` dans `.env` (par exemple `WEB_PORT=8081`), puis `docker compose up -d`. Pour trouver le programme : `lsof -i :8080` (Mac) ou `netstat -ano \| findstr :8080` (Windows). |
| Oracle redémarre en boucle ou reste `unhealthy` | Presque toujours un manque de mémoire : Docker Desktop, Settings, Resources, Memory à au moins 4 Go. |
| `ORA-01017` dans le journal de l'API (`[db] Tentative .../10 echouee`), ou `/api/sante` répond `503` | Le compte GESTIONJEUX n'existe pas encore (section 8.4, étape 2) ou `.env` ne correspond pas à `utilisateur.sql`. Corriger, puis `docker compose up -d` si `.env` a changé, sinon `docker compose restart api`. |
| `ORA-28000` (compte verrouillé) dans le journal de l'API | Le profil `P_COURS_3GB` (`001_schema_base.sql`) verrouille un compte après 10 connexions refusées (`FAILED_LOGIN_ATTEMPTS 10`), et l'API refait 10 tentatives à chaque démarrage. Corriger d'abord le mot de passe du `.env` (ligne `ORA-01017`), puis, connecté comme SYS : `ALTER USER gestionjeux ACCOUNT UNLOCK;`, et enfin `docker compose up -d`. |
| `502 Bad Gateway` ou `"title":"API injoignable"` sur `localhost:8080/api/...` | nginx fonctionne, mais pas l'API : `docker compose logs --tail 40 api` en donne la cause. |
| `ORA-04068` ou `ORA-04061` après un `install.sql` | Les packages ont été recréés pendant que l'API était connectée : `docker compose restart api`. |
| « Erreur interne du serveur » sur une page web, ou aucun package du projet dans VS Code (seulement `LOGGER`) | Les packages ne sont pas installés : relancer l'étape 2 de la section 8.4 et vérifier, à la fin, les 19 rangées `VALID` et les 44 tests réussis, puis `docker compose restart api`. |
| `ORA-01804` au démarrage d'Oracle | L'image Oracle n'est pas celle qui a créé la base. Le projet utilise `gvenzl/oracle-free:23.26.3-slim`; si la base a été créée en 23.26.2 (`docker compose exec oracle-db sqlplus -v`), retirer le `#` devant `ORACLE_TAG=23.26.2-slim` dans `.env`, puis `docker compose up -d`. |
| `ORA-01017`, `ORA-01033` ou `ORA-12514` au début de `install.sql` ou à une autre commande de la section 8.4 | La base n'est pas encore prête (attendre « (healthy) » dans `docker compose ps`), ou un mot de passe n'est pas celui du `.env` : `ORACLE_PASSWORD` pour `system` (commande et premier `CONNECT` de `install.sql`), `APP_USER_PASSWORD` pour `gestionjeux` (second `CONNECT` et `utilisateur.sql`). |
| `ORA-01920` à l'étape 1 de la section 8.4 (utPLSQL) | Le compte `UT3` existe déjà : utPLSQL est déjà installé dans cette base (vérification : étape 3 de `raccourci_sys.sql`). Passer à l'étape 2. |
| `ORA-06598: insufficient INHERIT PRIVILEGES privilege` en vérifiant la version de utPLSQL (`ut.version()`) connecté comme SYS | Ce n'est pas une erreur d'installation : le package `UT` de utPLSQL s'exécute avec les droits de l'usager qui l'appelle, et Oracle refuse de lui prêter ceux de SYS. Vérifier la version connecté comme GESTIONJEUX (étape 1 de `raccourci_gestionjeux.sql`), après l'étape 2 de la section 8.4, comme le document utPLSQL le fait avec un usager ordinaire (étape 4). |
| `SP2-0310: unable to open file "/sql/app/install.sql"` | Le conteneur Oracle a été créé avec l'ancien montage (`./oracle/app:/sql`) : `docker compose up -d` le recrée avec le montage `./oracle:/sql` (la base est gardée). Vérifier avec `docker compose exec oracle-db ls /sql/app`. |
| `SP2-0310` ou `SP2-0042` dans le conteneur, sur des lignes qui semblent correctes | Fins de ligne Windows (CRLF) : le dépôt a été cloné sous Windows avant l'ajout des règles de `.gitattributes`. Cloner le dépôt de nouveau (les scripts `.sql`, `.pks` et `.pkb` sont alors en LF), ou, dans VS Code, passer le fichier en `LF` (barre d'état). |
| `PLS-00201` sur `UT.EXPECT` ou `UT.RUN` à la fin de `install.sql` | utPLSQL n'est pas installé : faire l'étape 1 de la section 8.4 (comme SYS), puis relancer l'étape 2. Les tables, les packages d'API et les données sont quand même installés. |
| La fin de `install.sql` n'affiche pas `0 failed, 0 errored` | Lire le rapport de utPLSQL, corriger le package ou son test, puis relancer l'étape 2 de la section 8.4. |
| `SP2-0310` sur un fichier `exec_tests.sql` ou `exemples_appels_api.sql` dans VS Code | La commande `cd` doit d'abord viser le dossier `oracle/app/` du dépôt (`raccourci_gestionjeux.sql`). |
| `SQL>` reste affiché après une commande `docker compose exec` | Le script joué ne se termine pas par `EXIT` (un package seul, par exemple) : taper `exit`. `install.sql` et `99_verification.sql` se terminent par `EXIT`. |
| Dans VS Code, une seule instruction s'exécute | Sélectionner les lignes, puis les exécuter ensemble avec le bouton **execute script** (étape 1 de la section 8.4). |

### 8.8 Serveur API REST et interface web (livrable 4)

Les conteneurs de la section 8.3 servent le livrable 4 : l'API répond sur `http://localhost:3010/api/...` (accès direct, pour Postman) et sur `http://localhost:8080/api/...` (par nginx, pour les pages web). Chaque entité a un routeur, un contrôleur et un fichier d'accès aux données (`backend/src/routes/`, `controllers/` et `donnees/`), sur le modèle du gabarit `voitures` du dépôt `3gb-docker` (avec `donnees/` à la place de `models/`). Les routeurs sont branchés dans `server.js`, avant le middleware 404.

**Routes.** Toutes les routes sont préfixées par `/api`. Les quatre entités ont les mêmes cinq routes; seul le nom change (`jeux`, `genres`, `concepteurs`, `plateformes`). Les verbes et les codes HTTP sont ceux de la Leçon 10 (diapos 23 et 40).

| Méthode | Route | Fonction PL/SQL appelée | Succès | Erreurs possibles |
|---|---|---|---|---|
| GET | `/api/jeux?debut=0&limite=5` | `jeu_api.jeu_select(p_debut, p_limite)` | 200 : une page JSON (`limite`, `debut`, `taille`, `resultats`) | 400 (`debut` ou `limite` invalide; `limite` de 1 à 10) |
| GET | `/api/jeux/{id}` | `jeu_api.jeu_select(p_id_jeu)` | 200 : la même page, avec ce seul jeu dans `resultats` | 400 (identifiant invalide), 404 |
| POST | `/api/jeux` | `jeu_api.jeu_insert(...)` | 201 : `{"id_jeu": n}` et en-tête `Location` | 400, 409 (identifiant déjà utilisé) |
| PUT | `/api/jeux/{id}` | `jeu_api.jeu_update(...)` | 200 : `{"id_jeu": n, "nbre_rangees": 1}` | 400, 404 |
| DELETE | `/api/jeux/{id}` | `jeu_api.jeu_delete(p_id_jeu)` | 204 (aucun corps) | 400, 404, 409 (genre, concepteur ou plateforme encore utilisé par un jeu) |
| GET | `/api/sante` | requête sur `dual` | 200 | 503 (Oracle injoignable) |

Exemple de corps pour `POST /api/jeux` (les dates sont au format `AAAA-MM-JJ`; `id_jeu` est facultatif, Oracle l'assigne) :

```json
{
  "titre": "Zelda Tears of the Kingdom",
  "description": "Jeu d'aventure",
  "date_sortie": "2023-05-12",
  "prix": 89.99,
  "genre_id_genre": 2,
  "concepteur_id_concepteur": 3
}
```

**Erreurs.** Les erreurs des routes du projet suivent le format JSON:API (Leçon 09, diapos 40 à 46; `backend/src/lib/erreurs.mjs`) : les erreurs de validation (400) et les codes -20001, -20002 et -20003 du PL/SQL (404, 400 et 409). Les erreurs 502 et 504 de nginx ont le même format. Exemple pour `GET /api/jeux/999` :

```json
{ "errors": [ { "status": "404", "title": "Ressource introuvable", "detail": "Le jeu 999 est introuvable.", "code": "-20001", "meta": { "timestamp": "..." } } ] }
```

Les réponses générales reprises du `server.js` de `3gb-docker` gardent leur format `{"status": "error", "statusCode": ..., "message": "..."}` : route inconnue (404, `"la route est invalide"`), JSON mal formé (400) et erreur imprévue (500).

**Tests Postman.** La collection `postman/GestionJeux.postman_collection.json` couvre les cas nominaux et les cas d'erreur de chaque route (document « Utilisation de Postman ») :

1. Dans Postman : **Import**, puis choisir `postman/GestionJeux.postman_collection.json`.
2. La variable de collection `baseUrl` vaut `http://localhost:3010/api` (accès direct à l'API). Pour passer par nginx, la changer pour `http://localhost:8080/api`.
3. Sur la collection : **Run collection**, en gardant l'ordre des requêtes.

La collection contient 66 requêtes, chacune avec ses tests automatiques (`pm.test`) :

- **Santé et serveur** : connexion à Oracle, route invalide (404), JSON mal formé (400), corps qui n'est pas un objet (400).
- **Pour chaque entité**, un dossier **Cas nominaux** (lister, ajouter, lire, modifier, supprimer) et un dossier **Cas d'erreur** : rangée supprimée ou inexistante (404), identifiant non numérique (400), limite trop grande (400), champ obligatoire absent (400) et identifiant déjà utilisé (409). Pour les genres, les concepteurs et les plateformes : suppression d'une rangée encore utilisée par un jeu (409).
- **Erreurs propres au jeu** : prix négatif, genre ou concepteur inexistant, date mal formée, prix non numérique, titre trop long et modification avec un prix négatif (400).

Les cas nominaux créent leur propre rangée, puis la suppriment : la collection peut être relancée sans réinitialiser la base.

**Interface web.** Le site `http://localhost:8080` a une page par entité, avec toutes les opérations CRUD, comme la page `cours` fournie en exemple (Projet de session, livrable 4). Chaque page est dans son sous-répertoire de `frontend/` : les jeux (`jeux/index.html`, adresse `/jeux/`), les genres (`genres/index.html`, adresse `/genres/`), les concepteurs (`concepteurs/index.html`, adresse `/concepteurs/`) et les plateformes (`plateformes/index.html`, adresse `/plateformes/`). L'adresse `http://localhost:8080` (`frontend/index.html`) redirige vers la page des jeux. Un menu, en haut de chaque page, mène aux trois autres; la page affichée y est en bleu. Les visuels et la logique sont repris de `cours.html`, `cours.css`, `cours.js`, `events.js`, `api.js` et `ui.js` du dépôt `3gb-docker`. Les fichiers suivent l'organisation de la Leçon 12 (diapos 6 et 21) : chaque page a son fichier HTML, et les quatre pages partagent `style.css`, `api.js`, `ui.js`, `event.js` et `app.js`, à la racine de `frontend/` (chemins `../style.css` et `../app.js`).

**Page des jeux** (`jeux/index.html`), adaptée à la table JEU :

| Section de la page | Cas d'utilisation | Appels à l'API |
|---|---|---|
| Rechercher un jeu : ID, puis « Rechercher » (ou Entrée) | CU-04 | `GET /api/jeux/{id}` |
| Détails du jeu : titre, description, date de sortie, prix, genre, concepteur et plateformes (en lecture seule) | CU-05 | Les listes déroulantes sont remplies par `GET /api/genres` et `GET /api/concepteurs`. |
| « Nouveau jeu », puis « Enregistrer » | CU-06 | `POST /api/jeux` : le nouvel ID s'affiche dans le champ de recherche. |
| Modifier les champs d'un jeu affiché, puis « Enregistrer » | CU-07 | `PUT /api/jeux/{id}` |
| « Supprimer », puis « Oui, supprimer » dans le dialogue de confirmation | CU-08 | `DELETE /api/jeux/{id}` |
| Liste des jeux, 5 par page (« Précédent », « Suivant »); un clic sur une ligne affiche le jeu | CU-03 | `GET /api/jeux?debut=…&limite=5` |

**Pages des genres, des concepteurs et des plateformes** : mêmes sections et mêmes boutons que la page des jeux, avec les colonnes de leur table. Le code est commun : `app.js` décrit chaque entité (ressource de l'API, identifiant, champs, colonnes de la liste et messages), et la deuxième partie de `event.js` fait le reste.

| Page | Champs du formulaire | Colonnes de la liste | Appels à l'API |
|---|---|---|---|
| `genres/index.html` | nom (obligatoire, 50 caractères), description (255) | ID, nom, description | `GET`, `POST`, `PUT` et `DELETE` sur `/api/genres` et `/api/genres/{id}` |
| `concepteurs/index.html` | nom (obligatoire, 100 caractères), pays (500) | ID, nom, pays | les mêmes, sur `/api/concepteurs` |
| `plateformes/index.html` | nom (obligatoire, 50 caractères) | ID, nom | les mêmes, sur `/api/plateformes` |

- Les pages appellent l'API par l'adresse relative `/api` (Leçon 12, diapo 23) : nginx relaie l'appel au conteneur `api`, sans CORS.
- Avant l'envoi, la page des jeux vérifie que le titre est présent, que le prix est un nombre positif ou nul, et qu'un genre et un concepteur sont choisis; les autres pages vérifient que le nom est présent. Les messages s'affichent sous les champs, et la longueur de chaque champ est limitée à celle de sa colonne (attribut `maxlength`).
- Quand l'API refuse une requête (404, 400, 409, ou 502 de nginx), la page affiche en rouge le message de l'API (`detail` du document JSON:API), par exemple « Le jeu 999 est introuvable. » (Leçon 12, diapos 18 à 20). Un genre, un concepteur ou une plateforme encore utilisé par un jeu ne peut pas être supprimé : l'API répond 409, et son message s'affiche.
- Les plateformes d'un jeu sont affichées sur la page des jeux, mais aucune page ne modifie l'association entre un jeu et ses plateformes : l'API ne gère pas la table JEU_PLATEFORME (la page des plateformes gère seulement la table PLATEFORME).
- Une modification ne vide pas un champ facultatif : les fonctions `_update` gardent la valeur actuelle quand un paramètre est vide (`COALESCE`).
