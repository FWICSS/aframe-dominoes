// Cadrage de la caméra hors VR (ordinateur, mobile), en mètres, repère du joueur.
// Utilisable dans le navigateur (window.DominoView) et dans Node (tests).
//
// Pourquoi : assis à sa place (0,85 m du centre, yeux à 1,22 m), un joueur sur
// écran large voit ses voisins de gauche et de droite à 45° de l'axe et à
// 1,2 m : leurs bustes remplissent les bords du cadre et masquent le décor
// (BUG-001). En paysage, la caméra recule et monte un peu, comme un regard
// par-dessus sa propre épaule : les voisins entrent entiers dans le cadre.
// Le recul ne vaut que pour l'affichage : la pose envoyée aux autres reste
// celle de la place (voir `headOffset`), sinon mon avatar flotterait derrière
// ma chaise chez eux.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DominoView = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SEATED_EYE_Y = 1.22;
  var LANDSCAPE_MIN = 1.2;

  /**
   * Position locale de la caméra dans le rig et inclinaison de départ.
   * - spectateur (pas de place) : debout, plus haut, regard vers la table ;
   * - assis en portrait : à la place, le cadre étroit ne montre pas les voisins ;
   * - assis en paysage (largeur ≥ 1,2 × hauteur) : recul et hauteur, voisins
   *   entiers. Sous 1,2, le recul ferait sortir leurs têtes du cadre ; à la place,
   *   ils sont hors champ.
   * @param {{ seated: boolean, aspect: number }} o aspect = largeur / hauteur du cadre
   * @returns {{ y: number, z: number, pitch: number }} z positif = recul, loin de la table
   */
  function desktopView(o) {
    if (!o.seated) return { y: 1.6, z: 0, pitch: -0.55 };
    if (!(o.aspect >= LANDSCAPE_MIN)) return { y: SEATED_EYE_Y, z: 0, pitch: -0.62 };
    return { y: 1.5, z: 0.35, pitch: -0.68 };
  }

  /**
   * Décalage entre la caméra affichée et la tête du joueur à sa place, à
   * retrancher de la position de la caméra avant d'envoyer la pose.
   * @param {{ y: number, z: number }} view résultat de `desktopView`
   * @returns {{ y: number, z: number }} nul pour un spectateur et en portrait
   */
  function headOffset(view) {
    if (view.z === 0) return { y: 0, z: 0 };
    return { y: view.y - SEATED_EYE_Y, z: view.z };
  }

  return { desktopView: desktopView, headOffset: headOffset, SEATED_EYE_Y: SEATED_EYE_Y, LANDSCAPE_MIN: LANDSCAPE_MIN };
});
