# =====================================================================
# Image de l'API REST
# Repris du dépôt 3gb-docker du cours. Changement : démarrage sans --watch
# (voir CMD), pour que Docker relance l'API quand Node s'arrête.
#
# node-oracledb est utilise en mode THIN : du JavaScript pur, aucun
# Oracle Instant Client a installer. C'est ce qui rend l'image legere
# ET identique sur amd64 (PC Windows) et arm64 (Mac Apple Silicon).
# =====================================================================

FROM node:24.22.3-alpine

WORKDIR /app

# Les dependances sont installees DANS L'IMAGE, pas sur le poste de
# l'etudiant. On ne monte donc jamais node_modules depuis l'hote :
# c'est ce qui casse un projet partage entre un Mac ARM et un PC x86.
#
# npm ci installe EXACTEMENT les versions de package-lock.json : tous les
# etudiants obtiennent les memes dependances, peu importe le jour du build.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copie de reference. En developpement, « docker compose watch »
# synchronise ensuite ./backend/src dans ce dossier (voir develop.watch
# dans docker-compose.yml).
COPY src ./src

EXPOSE 3010

# Pas de --watch : si Node plante (ex. Oracle injoignable apres les 10
# tentatives de initPool), le processus se termine, le conteneur s'arrete et
# la politique « restart: unless-stopped » le relance. Avec --watch, Node
# restait en vie en attendant un changement de fichier : aucun redemarrage.
# En developpement, « docker compose watch » copie le code puis redemarre le
# conteneur (action sync+restart dans docker-compose.yml).
CMD ["node", "src/server.js"]
