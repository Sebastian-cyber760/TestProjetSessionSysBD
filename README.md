# TestProjetSessionSysBD (Groupe 1 – Projet de session SysBD)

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
| Analyse préliminaire (livrable #2) | `docs/Equipe01_analysep_l2.docx` : besoins, exigences, modèle de données, besoins de transfert, cas d'utilisation et écrans de la page web (version finale révisée le 29 novembre) | Semaine 6 |
| Prototype API PL/SQL (livrable #3) | 16 méthodes pour 4 entités, 4 packages de tests, Javadoc, logger, scripts d'installation comme l'exemple `cours.zip` | Semaine 10 (autoévaluation en semaine 9) |
| Corrections du livrable #3 | Corrections du compte rendu : tests unitaires, utilisateur `002_creer_utilisateur.sql`, conteneurs Docker, installation automatisée (`00_installer.sh`), organisation GitHub | Semaine 14 |
| Serveur API REST (livrable #4) | Serveur Node.js, page web CRUD, tests Postman, documentation finale, présentation | Semaine 14 |

## 7. Structure du dépôt

Le dépôt suit la page « Structure du projet » du document « Description du projet » et le dépôt d'exemple `3gb-docker` du cours : trois conteneurs Docker (Oracle, API Node.js et nginx) décrits dans `docker-compose.yml`. Le livrable 3 (base de données et API PL/SQL) se trouve dans `oracle/`, organisé comme l'exemple `cours.zip`. Le livrable 4 comprend le serveur API REST (`backend/`), la page web de gestion des jeux (`frontend/`) et la collection Postman (`postman/`). Les éléments marqués « produit par » n'apparaissent qu'après l'exécution du script indiqué.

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
frontend/                      Page web de gestion des jeux, servie par nginx (Leçon 12, diapo 6)
  index.html                   Structure de la page
  style.css                    Présentation visuelle
  api.js                       Communication avec l'API (fetch vers /api/jeux, /api/genres, /api/concepteurs)
  ui.js                        Affichage : messages, erreurs, formulaire, liste
  event.js                     Gestion des événements et coordination
  app.js                       Initialisation de l'application
nginx/
  default.conf                 Fichiers statiques de frontend/ et relais /api/ vers le conteneur api
postman/
  GestionJeux.postman_collection.json
                               Tests de l'API : 66 requêtes, cas nominaux et cas d'erreur (section 8.8)
oracle/
  init/                        Joué AUTOMATIQUEMENT, une seule fois, à la création de la base
    001_schema_base.sql        Schéma de base du cours : tablespace TBS_3GB, rôle R_APP_3GB, profil P_COURS_3GB
  app/                         Monté dans le conteneur Oracle sous /sql (joué par l'installeur ou à la main)
    00_installer.sh            Installation automatique en une commande (section 8.4.1) : compte, logger, utPLSQL, creer_env.sql
    002_creer_utilisateur.sql  Utilisateur GESTIONJEUX et ses droits (une seule fois, comme SYS)
    003_logger_install.sql     Logger 3.1.1 en un seul fichier (repris de 3gb-docker), joué par l'installeur
    raccourci_sys.sql          Commandes à exécuter comme SYS
    raccourci_gestionjeux.sql  Commandes à exécuter comme GESTIONJEUX
    creer_env.sql              Installe tout (tables, données, API, tests) et exécute les tests
    supprimer_objets.sql       Supprime les packages et les tables du projet (logger est gardé)
    01_creation.sql            Tables et contraintes (clés, NOT NULL, UNIQUE et CHECK)
    02_peuplement.sql          Données initiales
    exec_tests.sql             Exécute les 4 suites de tests
    exemples_appels_api.sql    Démonstration des appels de l'API
    build-doc.sh               Génère la documentation de l'API (Javadoc, markdown, site web)
    05_RESET_MANUEL.sql, 06_verification.sql, 08_audit_final.sql
                               Outils de vérification de l'équipe
    source/                    Packages de l'API (.pks et .pkb)
    test/                      Packages de tests (<entite>_api_test)
    md/                        Documentation markdown (produit par build-doc.sh)
    resultat.log               Résultat de l'installation et des tests (produit par creer_env.sql; avec l'installeur, voir 8.4.1)
.env                           Variables d'environnement réelles (jamais versionné)
.env.example                   Modèle du fichier .env (à copier en .env)
.gitattributes                 Fins de ligne LF pour les scripts .sh
.gitignore                     Fichiers ignorés par Git (.env, node_modules, journaux)
docker-compose.yml             Les trois conteneurs, leur réseau et le volume de la base
README.md                      Ce document
```

## 8. Installation et déploiement

Cette procédure permet à une autre personne (un membre de l'équipe ou l'enseignante) d'installer le projet à partir de GitHub et d'exécuter ses tests. Elle suit le README du dépôt `3gb-docker` du cours. La section 8.4 couvre la base de données et l'API PL/SQL (livrable 3); la section 8.8 couvre le serveur API REST, la collection Postman et l'interface web (livrable 4).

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
| VS Code et l'extension Oracle SQL Developer | Exécuter les scripts SQL avec le bouton **execute script** (installation manuelle, section 8.4.2, et travail quotidien) |
| logger 3.1.1 | Journalisation du code PL/SQL. Fourni dans le dépôt (`003_logger_install.sql`) et installé dans GESTIONJEUX par l'installeur (section 8.4.1). Le dossier de logger n'est nécessaire que pour l'installation manuelle (section 8.4.2). |
| utPLSQL 3.2.3 (`utPLSQL.zip`) | Tests unitaires PL/SQL. À télécharger : installé comme SYS dans FREEPDB1 par l'installeur (section 8.4.1) ou à la main (section 8.4.2). |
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

À la création de la base, le conteneur Oracle joue **tout seul** `oracle/init/001_schema_base.sql` (tablespace `TBS_3GB`, rôle `R_APP_3GB` et profil `P_COURS_3GB`). Ce script ne se rejoue jamais tant que le volume `oracle-data` existe. Le conteneur `api` attend que la base soit prête (`healthcheck` et `depends_on` dans `docker-compose.yml`).

À cette étape, `gestionjeux-api` n'est pas encore *healthy* : le compte GESTIONJEUX n'existe pas encore (section 8.4). L'API fait 10 tentatives de connexion, à 5 secondes d'intervalle, puis s'arrête; Docker la relance (`restart: unless-stopped`) jusqu'à ce que le compte existe.

> Si un ancien conteneur Oracle (créé avec `docker run`) occupe déjà le port 1521 (`docker ps` affiche les conteneurs démarrés), changez la valeur de `ORACLE_PORT` dans `.env`, puis relancez `docker compose up -d`; les connexions VS Code utilisent alors ce nouveau port. Les objets de GESTIONJEUX doivent ensuite être installés dans la nouvelle base (section 8.4).

### 8.4 Base de données et API PL/SQL (livrable 3)

Le compte GESTIONJEUX, logger, utPLSQL, les tables, les données, l'API PL/SQL et ses tests s'installent avec **une seule commande**, comme dans le dépôt `3gb-docker` du cours (compte rendu du livrable 3 : « Proposer une installation plus automatisée avec le docker compose »). La section 8.4.2 donne les mêmes étapes, une à une, dans VS Code.

#### 8.4.1 Installation automatique (recommandée)

1. **Copier utPLSQL dans le conteneur Oracle** (une seule fois par base). Le cadriciel utPLSQL v3.2.3 n'est pas fourni dans le dépôt. Téléchargez `utPLSQL.zip` depuis la page de la version, <https://github.com/utPLSQL/utPLSQL/releases/tag/v.3.2.3> (attention au point dans `v.3.2.3`), puis décompressez-le : vous obtenez un dossier `utPLSQL`, qui contient un sous-dossier `source`. Copiez ce sous-dossier dans le conteneur, en remplaçant le chemin par celui où vous avez décompressé l'archive (sous Windows, il ressemble à `C:\Users\<vous>\Downloads\utPLSQL\source`) :

   ```bash
   docker compose cp ~/Downloads/utPLSQL/source oracle-db:/tmp/utplsql_source
   docker compose exec -u root oracle-db chown -R oracle:oinstall /tmp/utplsql_source
   ```

   La seconde commande est **obligatoire** : `docker compose cp` garde le propriétaire de votre poste, et l'usager `oracle` du conteneur ne pourrait pas écrire dans le dossier (README de `3gb-docker`, section « Installer utPLSQL »).

2. **Lancer l'installeur**, dans un terminal, à la racine du dépôt. L'installeur tourne **dans** le conteneur : la commande est la même sous PowerShell, macOS et Linux.

   ```bash
   docker compose exec oracle-db bash /sql/00_installer.sh
   docker compose restart api
   ```

   Le `restart` relance tout de suite la connexion de l'API avec le compte qui existe désormais (section 8.3).

`oracle/app/00_installer.sh` joue ces étapes dans l'ordre, et ce que chaque script affiche défile à l'écran :

| Étape | Script | Compte | Sautée si |
|---|---|---|---|
| 1 | `002_creer_utilisateur.sql` | SYS | le compte GESTIONJEUX existe déjà |
| 2 | `003_logger_install.sql` (logger 3.1.1, repris du dépôt `3gb-docker`) | GESTIONJEUX | logger est déjà installé (le rejouer viderait le journal) |
| 3 | `install_headless_with_trigger.sql` de utPLSQL, dans `/tmp/utplsql_source` | SYS | utPLSQL est déjà installé |
| 4 | `creer_env.sql` : tables, données, API et tests unitaires | GESTIONJEUX | jamais |

L'installeur s'arrête au **premier script en erreur** (`ORA-`, `PLS-`, `SP2-`, erreur de compilation) ou si un test unitaire échoue, et affiche la cause (section 8.7). Corrigez, puis relancez la même commande : les étapes déjà faites sont sautées. **Attention : chaque lancement rejoue `creer_env.sql`, qui supprime et recrée les objets du projet et leurs données.**

Résultat attendu, à la fin :

```text
Tests unitaires : 44 tests, 0 failed, 0 errored, 0 disabled, 0 warning(s)
```

Le dossier `oracle/app/` est monté en lecture seule dans le conteneur (`/sql`). L'installeur travaille donc dans une copie des scripts, `/tmp/gestionjeux`, dont il retire les fins de ligne Windows (dépôt cloné sous Windows); c'est là que `creer_env.sql` écrit `resultat.log`. Pour le copier dans `oracle/app/`, puis le vérifier comme à l'étape 6 de la section 8.4.2 :

```bash
docker compose cp oracle-db:/tmp/gestionjeux/resultat.log oracle/app/resultat.log
```

utPLSQL et logger sont installés dans la base, donc dans le volume `oracle-data` : ils survivent aux redémarrages et à `docker compose down`, mais doivent être réinstallés après un `docker compose down -v` (étape 1, puis l'installeur).

> Les mots de passe de l'installeur sont ceux du `.env.example`. Si vous les avez changés, modifiez aussi `002_creer_utilisateur.sql` (`DEFINE app_user` et `DEFINE app_password`) et le haut de `00_installer.sh` (`APP_USER` et `APP_PASSWORD`). Au besoin, remplacez aussi l'adresse `host` de la règle du débogueur dans `002_creer_utilisateur.sql` avant le premier lancement (document « Configuration du débogueur »).

#### 8.4.2 Installation manuelle dans VS Code

Les mêmes étapes peuvent être faites une à une, comme dans les documents « Installation et utilisation de utPLSQ-framework » et « Installation et utilisation de Logger ». Les commandes se trouvent aussi dans `oracle/app/raccourci_sys.sql` et `oracle/app/raccourci_gestionjeux.sql`. Dans VS Code, sélectionner les lignes, puis les exécuter ensemble avec le bouton **execute script** (document « Installation et utilisation de Logger »). Remplacer les chemins par ceux de votre poste. Les connexions VS Code utilisent l'hôte `localhost`, le port `1521` et le service `FREEPDB1`.

1. **Créer l'utilisateur GESTIONJEUX** (une seule fois par base, comme **SYS**). Les valeurs `DEFINE app_user` et `DEFINE app_password` de `oracle/app/002_creer_utilisateur.sql` doivent être celles de `APP_USER` et `APP_USER_PASSWORD` dans `.env`. Au besoin, remplacer aussi l'adresse `host` de la règle du débogueur (document « Configuration du débogueur »). Dans VS Code, connecté comme **SYS** (mot de passe : `ORACLE_PASSWORD` du `.env`), étape 3 de `raccourci_sys.sql` :

   ```sql
   cd "C:\chemin\vers\le\depot\oracle\app"
   @002_creer_utilisateur.sql
   ```

   Puis, dans un terminal, à la racine du dépôt : `docker compose restart api`. Le `restart` relance tout de suite la connexion de l'API avec le nouveau compte; sans lui, il faut attendre sa prochaine tentative.

   Créer ensuite une connexion VS Code pour **GESTIONJEUX** (mot de passe : `APP_USER_PASSWORD` du `.env`). Toutes les étapes suivantes, sauf l'étape 2, se font avec cette connexion, jamais avec SYS.

2. **Installer utPLSQL** (une seule fois par base), selon le document « Installation et utilisation de utPLSQ-framework ». Dans VS Code, connecté comme **SYS** :

   ```sql
   ALTER SESSION SET CONTAINER = FREEPDB1;
   cd "C:\chemin\vers\utPLSQL\source"
   @install_headless_with_trigger.sql
   ```

3. **Installer logger 3.1.1 dans GESTIONJEUX** (une seule fois par base), selon le document « Installation et utilisation de Logger ». Les droits de son étape 3 sont déjà donnés par `002_creer_utilisateur.sql` :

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

   Le script vérifie que logger et utPLSQL sont présents, supprime les objets du projet (logger est gardé), crée les tables et leurs contraintes, insère les données initiales, compile `api_erreurs`, les 4 packages d'API et les 4 packages de tests, puis exécute les tests. Tout ce qu'il affiche est aussi écrit dans `oracle/app/resultat.log`. Il peut être relancé autant de fois que nécessaire. **Attention : il supprime et recrée les objets du projet et leurs données.**

6. **Vérifier `resultat.log`** :

   - au début, les deux rangées de `LOGGER` (statut `VALID`) et la version de utPLSQL (`UT_VERSION`);
   - le statut `VALID` pour `LOGGER`, `API_ERREURS`, les 4 packages d'API et les 4 packages de tests;
   - aucune rangée dans la liste des erreurs de compilation (`user_errors`);
   - à la fin du rapport de utPLSQL : `44 tests, 0 failed, 0 errored, 0 disabled, 0 warning(s)`.

Commandes utiles ensuite (connecté comme GESTIONJEUX, dans le dossier `oracle/app/`) :

| Commande | Utilité |
|---|---|
| `@@exec_tests.sql` | Réexécuter seulement les tests unitaires |
| `@@exemples_appels_api.sql` | Démontrer les appels de l'API et ses erreurs (les changements sont annulés à la fin) |
| `SELECT id, logger_level, scope, text FROM logger_logs ORDER BY id DESC;` | Lire les traces de logger, les plus récentes en premier |

**Documentation de l'API (Javadoc)** : `oracle/app/build-doc.sh` génère les fichiers markdown du répertoire `oracle/app/md/` avec plsql-md-doc, puis le site web avec MkDocs, selon le document « Génération de sites de documentation à partir de la JavaDoc ». Avant la première utilisation : installer plsql-md-doc et MkDocs, créer l'entrée `gestionjeux` dans le fichier `config.json` de plsql-md-doc (source : `oracle/app/source`; sortie : `oracle/app/md`), puis remplacer les chemins du script.

### 8.5 Valider la chaîne complète

Une fois le compte GESTIONJEUX créé (section 8.4) :

```bash
docker compose ps                            # les 3 conteneurs « (healthy) » (environ une minute pour l'API)
curl.exe http://localhost:3010/api/sante     # l'API parle à Oracle (macOS et Linux : curl)
curl.exe http://localhost:8080/api/sante     # la même réponse, mais relayée par nginx
```

Résultat attendu : `{"statut":"ok","oracle":{...,"PDB":"FREEPDB1","USAGER":"GESTIONJEUX"}}`. Si le premier appel fonctionne et pas le second, le problème est dans `nginx/default.conf`. La même vérification se fait dans Postman : `GET http://localhost:3010/api/sante`.

Une fois `creer_env.sql` exécuté (section 8.4, par l'installeur ou à la main), ouvrir `http://localhost:8080` dans le navigateur : la page « Gestion des jeux vidéo » affiche les 4 jeux de `02_peuplement.sql` (section 8.8).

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
| `frontend/*.html`, `*.js`, `*.css` | Rien : rafraîchir le navigateur |
| `backend/src/*.js`, `*.mjs` | Rien, si `docker compose watch` tourne |
| `backend/package.json` (nouvelle dépendance) | `docker compose up -d --build api` |
| `nginx/default.conf` | `docker compose restart web` |
| `oracle/app/*.sql` | Rejouer le script dans VS Code, ou relancer l'installeur (section 8.4.1), qui rejoue `creer_env.sql` et remet les données de départ |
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
| `docker compose down -v` | Arrêter **et effacer la base** : il faut ensuite refaire toute la section 8.4 |

### 8.7 Problèmes fréquents

| Message ou symptôme | Solution |
|---|---|
| `port is already allocated` ou `address already in use` | Un autre programme, ou un ancien conteneur Oracle, occupe le port 1521, 3010 ou 8080. Changer `ORACLE_PORT`, `API_PORT` ou `WEB_PORT` dans `.env` (par exemple `WEB_PORT=8081`), puis `docker compose up -d`. Pour trouver le programme : `lsof -i :8080` (Mac) ou `netstat -ano \| findstr :8080` (Windows). |
| Oracle redémarre en boucle ou reste `unhealthy` | Presque toujours un manque de mémoire : Docker Desktop, Settings, Resources, Memory à au moins 4 Go. |
| `ORA-01017` dans le journal de l'API (`[db] Tentative .../10 echouee`), ou `/api/sante` répond `503` | Le compte GESTIONJEUX n'existe pas encore (section 8.4) ou `.env` ne correspond pas à `002_creer_utilisateur.sql`. Corriger, puis `docker compose up -d` si `.env` a changé, sinon `docker compose restart api`. |
| `ORA-28000` (compte verrouillé) dans le journal de l'API | Le profil `P_COURS_3GB` (`001_schema_base.sql`) verrouille un compte après 10 connexions refusées (`FAILED_LOGIN_ATTEMPTS 10`), et l'API refait 10 tentatives à chaque démarrage. Corriger d'abord le mot de passe du `.env` (ligne `ORA-01017`), puis, connecté comme SYS : `ALTER USER gestionjeux ACCOUNT UNLOCK;`, et enfin `docker compose up -d`. |
| `502 Bad Gateway` ou `"title":"API injoignable"` sur `localhost:8080/api/...` | nginx fonctionne, mais pas l'API : `docker compose logs --tail 40 api` en donne la cause. |
| `ORA-04068` ou `ORA-04061` après un `creer_env.sql` | Les packages ont été recréés pendant que l'API était connectée : `docker compose restart api`. |
| `ORA-01804` au démarrage d'Oracle | L'image Oracle n'est pas celle qui a créé la base. Le projet utilise `gvenzl/oracle-free:23.26.3-slim`; si la base a été créée en 23.26.2 (`docker compose exec oracle-db sqlplus -v`), retirer le `#` devant `ORACLE_TAG=23.26.2-slim` dans `.env`, puis `docker compose up -d`. |
| `*** ECHEC : connexion SYS impossible` (installeur) | La base n'est pas encore prête (attendre « (healthy) » dans `docker compose ps`), ou le mot de passe SYS n'est pas `ORACLE_PASSWORD` du `.env`. |
| `*** ECHEC : connexion de gestionjeux impossible` (installeur) | Le mot de passe de GESTIONJEUX n'est pas le même dans `.env`, `002_creer_utilisateur.sql` et le haut de `00_installer.sh`. |
| `*** ECHEC : utPLSQL absent.` ou `droits du dossier de utPLSQL.` (installeur) | Faire l'étape 1 de la section 8.4.1 (copie du dossier `source`, puis `chown`), puis relancer l'installeur. |
| `Enter value for action_type:` en boucle (installation de utPLSQL sans le `chown`) | Ctrl-C, faire le `chown` de l'étape 1 de la section 8.4.1, puis relancer l'installeur : il voit que le schéma `UT3` existe sans ses synonymes publics et joue `create_synonyms_and_grants_for_public.sql`, comme le README de `3gb-docker`. |
| `$'\r': command not found` en lançant `00_installer.sh` | Le fichier a des fins de ligne Windows (CRLF), alors que `.gitattributes` exige LF pour les `.sh`. Dans VS Code, cliquer sur `CRLF` dans la barre d'état, choisir `LF`, enregistrer, puis relancer. |
| `*** ECHEC : des tests unitaires échouent` (installeur) | Lire le rapport de utPLSQL affiché juste au-dessus (aussi dans `resultat.log`, section 8.4.1), corriger le package ou son test, puis relancer. |
| Aucune rangée `LOGGER` au début de `resultat.log` | logger n'est pas installé dans GESTIONJEUX : relancer l'installeur (section 8.4.1), ou refaire l'étape 3 de la section 8.4.2, connecté comme GESTIONJEUX. |
| Une erreur à la requête `ut_version` au début de `resultat.log` | utPLSQL n'est pas installé : étape 1 de la section 8.4.1, puis relancer l'installeur; ou étape 2 de la section 8.4.2, connecté comme SYS. |
| `resultat.log` n'est pas créé, ou un script appelé avec `@@` est introuvable | Installation manuelle : la commande `cd` ne vise pas le dossier `oracle/app/` du dépôt. Avec l'installeur, `resultat.log` est écrit dans le conteneur (section 8.4.1). |
| Une seule instruction s'exécute | Sélectionner les lignes, puis les exécuter ensemble avec le bouton **execute script**, comme indiqué au début de la section 8.4.2. |

### 8.8 Serveur API REST et interface web (livrable 4)

Les conteneurs de la section 8.3 servent le livrable 4 : l'API répond sur `http://localhost:3010/api/...` (accès direct, pour Postman) et sur `http://localhost:8080/api/...` (par nginx, pour la page web). Chaque entité a un routeur, un contrôleur et un fichier d'accès aux données (`backend/src/routes/`, `controllers/` et `donnees/`), sur le modèle du gabarit `voitures` du dépôt `3gb-docker` (avec `donnees/` à la place de `models/`). Les routeurs sont branchés dans `server.js`, avant le middleware 404.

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

**Interface web.** La page `http://localhost:8080` fait toutes les opérations CRUD sur l'entité JEU, comme la page `cours` fournie en exemple (Projet de session, livrable 4). Ses visuels et sa logique sont repris de `cours.html`, `cours.css`, `cours.js`, `events.js`, `api.js` et `ui.js` du dépôt `3gb-docker`, adaptés à la table JEU. Les fichiers suivent l'organisation de la Leçon 12 (diapos 6 et 21).

| Section de la page | Cas d'utilisation | Appels à l'API |
|---|---|---|
| Rechercher un jeu : ID, puis « Rechercher » (ou Entrée) | CU-04 | `GET /api/jeux/{id}` |
| Détails du jeu : titre, description, date de sortie, prix, genre, concepteur et plateformes (en lecture seule) | CU-05 | Les listes déroulantes sont remplies par `GET /api/genres` et `GET /api/concepteurs`. |
| « Nouveau jeu », puis « Enregistrer » | CU-06 | `POST /api/jeux` : le nouvel ID s'affiche dans le champ de recherche. |
| Modifier les champs d'un jeu affiché, puis « Enregistrer » | CU-07 | `PUT /api/jeux/{id}` |
| « Supprimer », puis « Oui, supprimer » dans le dialogue de confirmation | CU-08 | `DELETE /api/jeux/{id}` |
| Liste des jeux, 5 par page (« Précédent », « Suivant »); un clic sur une ligne affiche le jeu | CU-03 | `GET /api/jeux?debut=…&limite=5` |

- La page appelle l'API par l'adresse relative `/api` (Leçon 12, diapo 23) : nginx relaie l'appel au conteneur `api`, sans CORS.
- Avant l'envoi, elle vérifie que le titre est présent, que le prix est un nombre positif ou nul, et qu'un genre et un concepteur sont choisis. Les messages s'affichent sous les champs.
- Quand l'API refuse une requête (404, 400, 409, ou 502 de nginx), la page affiche en rouge le message de l'API (`detail` du document JSON:API), par exemple « Le jeu 999 est introuvable. » (Leçon 12, diapos 18 à 20).
- Les plateformes d'un jeu sont affichées, mais la page ne les modifie pas : l'API ne gère pas la table JEU_PLATEFORME.
- Une modification ne vide pas un champ facultatif : les fonctions `_update` gardent la valeur actuelle quand un paramètre est vide (`COALESCE`).