# Work-log - Dominos VR (aframe-dominoes)

> Rôle : chronologie des interventions, la plus récente en tête. Mis à jour : 2026-12-28. Prochain identifiant libre : sans objet (entrées datées).
> Voir aussi : roadmap.md · todo.md · done.md · work-log.md · pending-decision.md · decisions.md · bugs.md · quality-checklist.md

Légende : `[vérifié]` constaté dans le code, git ou une sortie de commande ; `[à confirmer]` repris d'un document sans preuve ; `[hypothèse]` déduction de l'agent ; `[reco]` recommandation de l'agent.

## 2026-12-28 · BUG-001, voisins qui débordent en vue ordinateur (v1.5.2)
- Agent : Claude Code · Worktree `aframe-dominoes-worktrees/avatars-voisins`, branche `fix/avatars-voisins` depuis `origin/master` (`f000260`). Carte de l'admin TAFRAP. Checkout principal laissé tel quel (`master` en retard de 8).
- Travaux : `public/js/view.js` (cadrage hors VR selon le format), `game.js` (`applyViewPosition`, recalage au redimensionnement, pose envoyée sans le recul), `test/view.test.js`. Commit `01559d1`.
- Tests : `npm test` 42/42, `node --check` ; Chrome du Mac sur `localhost`, partie à 4 avec 3 bots : avant, bustes des voisins sur les bords et têtes coupées ; après, les trois voisins entiers, décor visible, coup joué au clavier de la barre « Ma main » ; pose envoyée : tête à `(0, 1.22, 0.85)`, la place [vérifié].
- Non vérifié : portrait réel sur téléphone (couvert par le test seulement), VR (code non touché, cadrage d'origine).
- Reprise : push, PR, déploiement Coolify, constat en production puis BUG-001 en `Fermé`.

## 2026-12-10 · Alertes de sécurité : image Node 24.24.0 (v1.5.1)
- Agent : Claude Code · Worktree `aframe-dominoes-worktrees/securite-2026-12-10`, branche `fix/securite-2026-12-10` depuis `origin/master` (`eb59df5`). Alertes de admin.tafrap.fr/securite.
- Travaux : Dockerfile `node:24.22.3-alpine` -> `node:24.24.0-alpine` (CERTFR-2026-AVI-1705) ; Alpine 3.25.0 dans l'image (CERTFR-2026-AVI-1480, Alpine 3.22 < 3.22.8) ; CI en Node 24.24.0. Commit `cf76876`. `engines` (`>=24.22.0`) laissé à Renovate (PR #35 ouverte, qui ne touche pas l'image).
- Tests : `npm test` 34/34, `node --check` sans erreur, `npm audit` 0 ; `docker build` réussi, `node --version` v24.24.0 et `/etc/alpine-release` 3.25.0 dans l'image [vérifié].
- Reprise : push, PR, déploiement Coolify.

## 2026-11-25 · Page de mentions légales (TASK-013, DEC-005, v1.5.0)
- Agent : Claude Code, session vitrines · Worktree `aframe-dominoes-worktrees/mentions-legales`, branche `feat/mentions-legales` depuis `origin/master` (`3677580`).
- Travaux : `public/mentions-legales.html` (éditeur et hébergeur TAFRAP Studio depuis `tafrap-policy`, données traitées relevées dans le code : prénom transmis par WebSocket et gardé en mémoire le temps de la partie, `localStorage` `dominoes.name` et `dominoes.mic`, `sessionStorage` `dominoes.clientId`, voix WebRTC pair à pair avec STUN Google, ni cookie ni mesure d'audience) ; lien « Mentions légales et données » sous le crédit du formulaire d'accueil (`public/index.html`, `.credit.legal` dans `style.css`) ; `test/mentions.test.js` (contenu, lien, service HTTP).
- Tests : `npm test` 34/34 [vérifié].
- Constat : en production, `og:image` et favicon en 200 (TASK-009, curl du 2026-11-25).
- Reprise : push, PR, déploiement Coolify, curl de `/mentions-legales.html`.

## 2026-11-16 · Favicon, image de partage et balises Open Graph (TASK-009, v1.4.2)
- Agent : Claude Code, sur demande de Dimitri · Worktree `aframe-dominoes-worktrees/fix-partage-favicon`, branche `fix/partage-favicon` depuis `origin/master` (`b364b7b`, PR #32 fusionnée) · Commit : `fix(seo): ajoute favicon, image de partage et balises Open Graph`.
- Cause : `public/index.html` n'avait ni `og:image` ni `rel="icon"` ; `curl -sL https://dominos.tafrap.fr | grep -c og:image` = 0, `/favicon.ico` en 404 le 2026-11-16 [vérifié].
- Travaux : `public/favicon.ico` (16, 32, 48), `public/favicon.svg` et `public/apple-touch-icon.png` (180 px, fond `#1a1410`), dessinés d'après un domino du jeu (ivoire, points noirs) ; `public/og-image.jpg` 1200x630, capture réelle d'une manche contre trois bots (Playwright sur le serveur local), avec le nom et la promesse de l'écran d'accueil, sans mention de la voix ; balises `og:*` et `twitter:*` (`summary_large_image`, image en URL absolue) ; `test/partage.test.js`. Pas de logo TAFRAP sur l'image : le crédit reste textuel sur l'accueil.
- Composants : `public/index.html`, `public/` (fichiers statiques servis par `server/index.js`, types MIME déjà présents). Graphe graphify absent du dépôt.
- Tests : `npm test` 30/30, `node --check` sans erreur ; HTML servi en local (`PORT=3917`) : 16 balises `og:`/`twitter:`, trois `rel="icon|apple-touch-icon"` ; `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og-image.jpg` en 200 avec le bon type [vérifié].
- Reprise : push et redéploiement Coolify sur validation de Dimitri, puis contrôler l'aperçu dans WhatsApp ou LinkedIn (Post Inspector) pour clore TASK-009 (QC-016).

## 2026-11-15 · Crédit TAFRAP Studio : libellé commun et lien en `?ref=dominos` (v1.4.1)
- Agent : Claude Code, sur décision de Dim (TASK-054 du dépôt tafrap) · Dépôt recloné depuis GitHub (passage par `~/Desktop/_sas`, puis `~/Desktop/Dev/Projet/aframe-dominoes`) · Branche `feat/credit-tafrap` reprise, `origin/master` fusionnée dedans (merge, sans réécriture).
- Travaux : lien du crédit de `public/index.html` vers `https://tafrap.fr/?ref=dominos`, texte « Conçu et développé par TAFRAP Studio » (annonce « s'ouvre dans un nouvel onglet » gardée pour les lecteurs d'écran) ; nouveau `test/credit.test.js` ; `.env.*` ajouté au `.gitignore`.
- Tests : `npm ci`, `node --check` sur `server/*.js` et `public/js/*.js` sans erreur, `npm test` 27/27, page servie en local avec le crédit [vérifié].
- Reprise : PR vers `master` (v1.4.0 et v1.4.1), redéploiement Coolify, constat sur dominos.tafrap.fr.

## 2026-11-14 · Crédit TAFRAP Studio sur l'écran d'accueil (v1.4.0)
- Agent : Claude Code · Branche : `feat/credit-tafrap`
- Objectif : demande de Dimitri, crédit « Réalisé par TAFRAP Studio » sur ses sites en ligne (relevé dans `TAFRAP/tafrap/pilotage/marketing/CREDITS_REALISATIONS.md`).
- Travaux : lien en bas de la carte d'accueil vers `https://tafrap.fr/?utm_source=dominos.tafrap.fr&utm_medium=credit&utm_campaign=realisations`, nouvel onglet annoncé aux lecteurs d'écran ; masqué en jeu avec l'écran d'accueil.
- Tests : `npm test` 25/25 ; page servie en local avec le crédit (`curl`).
- Composants impactés : `public/index.html`, `public/css/style.css`.
- Reste : pousser la branche et déployer (Dimitri).

## 2026-11-14 · Dépendances vulnérables (veille de sécurité)
- Agent : Claude Code · Branche : `fix/deps-securite-2026-11` (depuis `origin/master`) · Commit : `fix(deps): corrige les dépendances vulnérables (veille de sécurité)`
- Objectif : demande de Dimitri, corriger les alertes de la veille de sécurité de l'admin TAFRAP.
- Travaux : `follow-redirects` 1.16.1 → 1.16.3 (transitif d'aframe, GHSA-mrwp-f3q8-3g9p, `npm audit fix`) ; `ws` 8.22.2 → 8.23.0 ; image `node:24.15.0-alpine` → `node:24.22.3-alpine` (Dockerfile) et Node 24.22.3 en CI ; `coturn/coturn` 4.7.0 → 4.19.0.
- Tests : `npm audit` 0 vulnérabilité `[vérifié]` ; `node --check` sur `server/*.js` et `public/js/*.js` sans erreur ; `npm test` 25/25 ; `docker build` réussi, `node --version` dans l'image v24.22.3 ; options coturn présentes dans `--help` de 4.19.0. Relais TURN non redéployé.
- Reprise : push et PR sur validation de Dimitri ; vérifier le relais TURN après redéploiement Coolify.

## 2026-11-01 · Renovate économe en CI
- Objectif : consigne de Dimitri, limiter le quota GitHub Actions.
- Travaux : PR mensuelle unique pour mineures et correctifs, majeures sur validation dans le tableau de bord, 3 PR ouvertes au plus, rebase seulement en cas de conflit. Alertes de sécurité à tout moment.
- Tests : `renovate-config-validator` local. Non poussé, en attente du push unique.

## 2026-11-01 · Version v1.3.1
- Objectif : demande de Dimitri, « tag les versions ».
- Travaux : manifeste, CHANGELOG et tag annoté `v1.3.1` alignés, en local.
- Tests : aucun, lot de versionnage. Push en attente de validation.

## 2026-11-01 · État au 2026-11-01
- Agent : assistant de pilotage · Branche : `master` · Commits : `docs(pilotage): etat au 2026-11-01`
- Travaux : `pilotage/state.md` et `docs/CONTEXT.md` créés ; roadmap, TASK-003 et contrôles QC-011, QC-013, QC-014 mis à jour.
- Fichiers : `pilotage/*`, `docs/CONTEXT.md`. Aucun code applicatif.
- Composants impactés : aucun composant de code. `graphify update .` lancé.
- Décisions : aucune
- Tests : `curl` et `gh` du 2026-11-01 (voir `state.md`) ; `npm test` non relancé.
- Blocages : aucun. Le `master` local est derrière le distant d'un commit, aucun `git fetch` lancé sur ce dépôt.
- Reprise : fusion et push sur validation, TASK-003, puis TASK-001.

## 2026-10-18 · Retrait des renvois de suivi en doublon
- Agent : Claude Code · Décision de Dimitri Aigle du 2026-10-18 : `pilotage/` fait foi, les doublons sont supprimés.
- Travaux : suppression de `todo.md` , qui ne contenaient plus qu'un renvoi vers `pilotage/` (contenu d'origine dans l'historique git).
- Fichiers : `todo.md` 
- Composants impactés : aucun (documentation)
- Décisions : aucune nouvelle
- Tests : aucun requis
- Blocages : aucun
- Reprise : inchangée, voir l'entrée précédente.

## 2026-10-18 · Mise en place du pilotage projet
- Agent : Claude Code · Branche : `master` · Commits : base `dbcca15`, puis le commit `docs(pilotage): mise en place du pilotage projet`
- Travaux : analyse du dépôt (manifeste, 30 derniers commits, tags, branches) ; graphe créé par `graphify extract . --code-only` (243 nœuds, 414 arêtes) ; hook graphify installé, attribut de fusion placé dans `.git/info/attributes` ; `graphify-out/` ajouté au `.gitignore` ; reprise intégrale de `todo.md` racine dans `pilotage/`, son corps remplacé par un renvoi d'une ligne (original dans l'historique git) ; écriture des huit fichiers.
- Fichiers : `pilotage/*.md` (8), `todo.md` (renvoi), `.gitignore` (1 ligne)
- Composants impactés : aucun composant de code. Composants nommés depuis le graphe : `Room`, `DominoGame`, `VoiceChat()`, `Avatar()`, `Connection()`, `chooseAction()`, `createServer()`.
- Décisions : aucune tranchée ; DEC-001 et DEC-002 ouvertes
- Tests : `npm test` 25/25 ; `node --check` sur `server/*.js` et `public/js/*.js` sans erreur ; `curl -sI https://dominos.tafrap.fr` 200 ; `config.json` servi sans entrée `turn:`
- Blocages : aucun
- Reprise : TASK-001 (coturn), puis TASK-005 (retour du test sur téléphone)
