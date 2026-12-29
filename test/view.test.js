'use strict';

// BUG-001 : en vue ordinateur, les avatars des voisins de gauche et de droite
// débordaient dans le cadre. On projette leurs têtes et leurs bustes avec la
// caméra réelle (fov vertical 70°, place à 0,85 m du centre) pour vérifier le
// cadrage, sans navigateur.

const test = require('node:test');
const assert = require('node:assert/strict');
const { desktopView, headOffset, SEATED_EYE_Y } = require('../public/js/view');

const SEAT_R = 0.85; // public/js/world.js
const HEAD_Y = 1.18; // pose de repos, public/js/avatars.js
const TORSO_Y = HEAD_Y - 0.42;
const HALF_FOV = (70 / 2) * (Math.PI / 180);

// Coordonnées normalisées (-1 à 1) d'un point vu par le joueur de la place 0.
function ndc(view, point, aspect) {
  const cam = [0, view.y, SEAT_R + view.z];
  const dx = point[0] - cam[0];
  const dy = point[1] - cam[1];
  const dz = point[2] - cam[2];
  const c = Math.cos(-view.pitch);
  const s = Math.sin(-view.pitch);
  const y = dy * c - dz * s;
  const z = dy * s + dz * c;
  const t = Math.tan(HALF_FOV);
  return { x: dx / -z / (t * aspect), y: y / -z / t, depth: -z };
}

const voisins = [
  [SEAT_R, HEAD_Y, 0],
  [-SEAT_R, HEAD_Y, 0],
  [0, HEAD_Y, -SEAT_R],
];

for (const aspect of [1.2, 4 / 3, 16 / 10, 16 / 9, 21 / 9]) {
  test(`paysage ${aspect.toFixed(2)} : les têtes des trois voisins sont dans le cadre`, () => {
    const v = desktopView({ seated: true, aspect });
    for (const p of voisins) {
      const n = ndc(v, p, aspect);
      assert.ok(Math.abs(n.x) <= 0.9 && Math.abs(n.y) <= 0.9, `tête hors cadre : ${JSON.stringify(n)}`);
    }
  });
}

test('16:9 : les voisins latéraux sont plus loin et plus près du centre qu\'avant le correctif', () => {
  const avant = { y: SEATED_EYE_Y, z: 0, pitch: -0.62 };
  const apres = desktopView({ seated: true, aspect: 16 / 9 });
  for (const p of [[SEAT_R, HEAD_Y, 0], [SEAT_R + 0.15, TORSO_Y, 0]]) {
    const a = ndc(avant, p, 16 / 9);
    const b = ndc(apres, p, 16 / 9);
    assert.ok(b.depth > a.depth * 1.25, 'pas assez de recul');
    assert.ok(Math.abs(b.x) < Math.abs(a.x) - 0.2, 'toujours collé au bord');
  }
});

test('portrait et spectateur gardent le cadrage d\'origine', () => {
  assert.deepEqual(desktopView({ seated: true, aspect: 9 / 16 }), { y: SEATED_EYE_Y, z: 0, pitch: -0.62 });
  assert.deepEqual(desktopView({ seated: true, aspect: 1 }), { y: SEATED_EYE_Y, z: 0, pitch: -0.62 });
  assert.deepEqual(desktopView({ seated: false, aspect: 16 / 9 }), { y: 1.6, z: 0, pitch: -0.55 });
  assert.deepEqual(desktopView({ seated: true, aspect: NaN }), { y: SEATED_EYE_Y, z: 0, pitch: -0.62 });
});

test('la pose envoyée aux autres retranche le recul : la tête reste à la place', () => {
  const v = desktopView({ seated: true, aspect: 16 / 9 });
  const o = headOffset(v);
  assert.ok(Math.abs(v.y - o.y - SEATED_EYE_Y) < 1e-9);
  assert.equal(v.z - o.z, 0);
  assert.deepEqual(headOffset(desktopView({ seated: true, aspect: 0.5 })), { y: 0, z: 0 });
  assert.deepEqual(headOffset(desktopView({ seated: false, aspect: 2 })), { y: 0, z: 0 });
});
