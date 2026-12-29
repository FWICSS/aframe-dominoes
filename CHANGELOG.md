# Journal des modifications

## 1.5.2 (2026-12-28)

- Sur ordinateur, les joueurs de gauche et de droite ne débordent plus sur les bords de l'écran : la vue recule un peu en paysage, ils tiennent entiers dans le cadre et le décor reste visible.

## 1.5.1 (2026-12-10)

- Sécurité : le serveur tourne sur une image Node 24.24.0 et Alpine à jour (CERTFR-2026-AVI-1705, CERTFR-2026-AVI-1480).

## 1.5.0 (2026-11-25)

- Une page « Mentions légales et données », liée depuis l'écran d'accueil, présente l'éditeur et l'hébergeur (TAFRAP Studio) et explique ce que deviennent le prénom, les réglages gardés dans le navigateur et la voix.

## 1.4.2 (2026-11-16)

- Un lien partagé vers le jeu affiche un aperçu : capture d'une partie, nom et promesse du jeu (WhatsApp, LinkedIn, Facebook, X).
- L'onglet du navigateur et l'écran d'accueil du téléphone affichent une icône en forme de domino.

## 1.4.1 (2026-11-15)

- Le crédit de l'écran d'accueil dit « Conçu et développé par TAFRAP Studio », le même libellé que sur les autres sites du studio, et mène à `https://tafrap.fr/?ref=dominos`.

## 1.4.0 (2026-11-14)

- Afficher « Réalisé par TAFRAP Studio » en bas de l'écran d'accueil, avec un lien vers tafrap.fr qui indique la provenance de la visite.

## 1.3.1 (2026-11-01)

- Construire les dominos de la main sans `innerHTML`, sans changement visible.

## 1.3.0 (2026-10-17)

- Jouer sans souris : la main s'affiche en boutons, utilisables au clavier, au lecteur d'écran et au doigt.
- Entendre la partie avec un lecteur d'écran : coups des autres joueurs, bouts de la chaîne, début de tour et blocage sont annoncés.
- Pouvoir zoomer la page sur mobile.
- Repérer les dominos jouables à leur position relevée, et plus seulement à leur couleur.
- Sur mobile, regrouper actions, bandeau et main en bas de l'écran pour dégager la table ; agrandir les petits textes.

## 1.2.0 (2026-10-17)

- Passer automatiquement le tour d'un joueur bloqué après 2 secondes, en le prévenant par un son et un bandeau orange.
- Réorganiser l'écran hors VR : classement trié en haut à gauche, salle et micro en haut à droite, bandeau de tour en bas au centre, réactions en bas à gauche.
- Agrandir les boutons (44 px minimum) et rendre l'interface lisible au clavier et par les lecteurs d'écran.

## 1.1.0 (2026-10-17)

- Fournir un relais TURN au chat vocal avec des identifiants temporaires, pour que la voix passe aussi en 4G et sur les réseaux d'entreprise.
- Durcir l'image Docker (utilisateur non privilégié, contrôle de santé) et documenter la mise en ligne sur Coolify dans DEPLOY.md.

## 1.0.1 (2026-10-17)

- Passer à A-Frame 1.8.0, qui retire une dépendance vulnérable (alerte de sécurité modérée).
- Corriger le service du moteur 3D, qui aurait cessé de se charger à la prochaine montée de version d'A-Frame.

## 1.0.0 (2026-10-12)

Première version publiée : une partie de dominos complète, jouable à plusieurs en réalité virtuelle dans le navigateur.

- Jouer à 2, 3 ou 4 autour d'une même table, avec un casque VR, un ordinateur ou un mobile, en rejoignant une salle par lien d'invitation.
- Prendre et poser les dominos à la manette, à la main (pincement) ou à la souris ; réorganiser sa main sur le chevalet.
- Choisir la variante (avec pioche ou bloqué) et le format : course aux points (50 à 200) ou compétition en 12 manches où la pose tourne.
- Voir le détail du calcul des points à la fin de chaque manche.
- Parler avec les autres joueurs en chat vocal spatialisé, avec relais TURN configurable pour les réseaux restrictifs.
- Compléter la table avec des bots ; un bot remplace un joueur déconnecté, qui retrouve sa place à son retour.
- Envoyer des réactions rapides visibles au-dessus de son avatar.
- Règles arbitrées par le serveur : chaque joueur ne reçoit que sa propre main.
