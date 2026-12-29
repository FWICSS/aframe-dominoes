# Bugs - Dominos VR (aframe-dominoes)

> Rôle : anomalies et leur cycle de vie. Mis à jour : 2026-12-28. Prochain identifiant libre : BUG-002.
> Voir aussi : roadmap.md · todo.md · done.md · work-log.md · pending-decision.md · decisions.md · bugs.md · quality-checklist.md

Légende : `[vérifié]` constaté dans le code, git ou une sortie de commande ; `[à confirmer]` repris d'un document sans preuve ; `[hypothèse]` déduction de l'agent ; `[reco]` recommandation de l'agent.
Statuts : `À analyser`, `À corriger`, `En cours`, `Corrigé` (commit exigé), `À vérifier`, `Fermé` (non-régression passée exigée).

## BUG-001 · Avatars des voisins qui débordent en vue ordinateur · Statut : `Corrigé`
- Gravité : mineure · Priorité : P2
- Environnement : navigateur d'ordinateur, hors VR
- Reproduction : 1. ouvrir une partie à 3 ou 4 joueurs sur ordinateur 2. regarder les places de gauche et de droite
- Attendu : avatars dans le cadre, décor visible · Observé : les avatars des voisins de gauche et de droite débordent dans le cadre et masquent le décor, gênant aussi pour la vidéo [vérifié le 2026-12-28, Chrome 1440 x 723, partie à 4 avec 3 bots]
- Cause : [vérifié] caméra à la place (0,85 m du centre, yeux à 1,22 m), fov vertical 70° : sur écran large, les voisins latéraux sont à 45° de l'axe et à 1,2 m, leurs têtes aux coins du cadre (x 0,95, y 0,92 en coordonnées normalisées) et leurs bustes sur les bords.
- Correction : TASK-008, commit `01559d1` : `public/js/view.js`, en paysage (largeur ≥ 1,2 × hauteur) la caméra recule de 0,35 m et monte à 1,50 m, inclinaison -0,68 ; la pose envoyée retranche le recul. · Non-régression : `test/view.test.js` (têtes des trois voisins dans le cadre de 1,2 à 21:9), constat Chrome du 2026-12-28. Reste à voir en production avant `Fermé`.
- Historique : 2026-10-18 ouvert (origine : todo.md ligne 22) ; 2026-12-28 corrigé sur `fix/avatars-voisins`, non poussé
