// Fabrique le livre-énigme imprimable « Minou et le trésor » en PDF (format US Letter).
// Usage : node livres-interactifs/fabrique-pdf.cjs en   (ou fr)
// Résultat : livres-interactifs/pdf/minou-tresor-<langue>.pdf
// Les énigmes sont tirées au hasard avec une graine fixe : le même livre sort à chaque fois.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const LANGUE = (process.argv[2] || 'en').toLowerCase();
const P = '#2d1b4e';
const COUL = ['#ef3b3b', '#3b82f6', '#22c55e', '#ffd60a', '#9d4edd', '#ff9f1c'];
const NOMS_COUL = { en: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'], fr: ['rouge', 'bleu', 'vert', 'jaune', 'violet', 'orange'] };

// ---------- Hasard reproductible ----------
let graine = 20261213;
const alea = () => (graine = graine * 16807 % 2147483647) / 2147483647;
const H = (a, b) => a + Math.floor(alea() * (b - a + 1));
const melange = t => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = H(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- Textes ----------
const T = {
  en: {
    titre: 'Minou and the Treasure', sous: 'A Logic Puzzle Adventure', age: 'Ages 4–8 · 20 puzzles · easy to hard',
    par: 'Name of the brave explorer:',
    intro: ['One morning, Minou the cat finds an old map under his bed.', 'Oh no! The map is torn into 20 pieces, and the wind has blown them away.', 'Every time you solve a puzzle, Minou gets one piece of the map back.', 'Solve all 20 puzzles to find the treasure!'],
    comment: 'How to play: read the question, solve the puzzle with a pencil, then color one map piece on the tracker page.',
    suivi: 'My treasure map', suiviTxt: 'Color one piece each time you solve a puzzle.',
    chap: ['The Fish Pond', 'The Odd Garden', 'The Rainbow Bridge', 'Box Mountain', 'The Maze Forest'],
    chapTxt: ['Minou runs to the pond. The fish know where the first pieces are… but first, count them!', 'In the garden, a mischievous gnome has hidden a piece among things that look alike.', 'To cross the rainbow bridge, Minou must find which color comes next.', 'The map pieces are inside boxes. Open them from the smallest to the biggest!', 'The treasure is near! Find the only path without rocks.'],
    q: { compter: 'How many fish? Circle the right number.', intrus: 'Circle the one that is different.', suite: 'What comes next? Circle the right color.', ordre: 'Write 1, 2, 3… from the smallest box to the biggest.', chemin: 'Trace the path that has no rock.' },
    niveau: 'Level', piece: 'Map piece',
    fin: 'You found the treasure!', finTxt: 'Minou is so happy. The treasure chest is full of… new puzzles for tomorrow!',
    diplome: 'Certificate of Great Explorer', diplomeTxt: 'solved all 20 puzzles and found the treasure with Minou.', date: 'Date:',
    reponses: 'Answer key (for grown-ups)', bonus: 'Bonus: play online!',
    bonusTxt: 'The interactive version talks, plays sounds and adapts to your child’s level. Open the link from your purchase message.',
    rep: { compter: n => `${n} fish`, intrus: p => `the ${p}`, suite: c => c, ordre: s => `left to right: ${s}`, chemin: c => `the ${c} path` },
    pos: ['1st', '2nd', '3rd', '4th', '5th'], de: 'from the left'
  },
  fr: {
    titre: 'Minou et le trésor', sous: 'Une aventure d’énigmes', age: '4-8 ans · 20 énigmes · du facile au difficile',
    par: 'Nom de l’explorateur ou de l’exploratrice :',
    intro: ['Un matin, Minou le chat trouve une vieille carte sous son lit.', 'Oh non ! La carte est déchirée en 20 morceaux, et le vent les a emportés.', 'Chaque fois que tu résous une énigme, Minou récupère un morceau de la carte.', 'Résous les 20 énigmes pour trouver le trésor !'],
    comment: 'Comment jouer : lis la question, résous l’énigme au crayon, puis colorie un morceau de carte sur la page de suivi.',
    suivi: 'Ma carte au trésor', suiviTxt: 'Colorie un morceau chaque fois que tu résous une énigme.',
    chap: ['La mare aux poissons', 'Le jardin bizarre', 'Le pont arc-en-ciel', 'La montagne de boîtes', 'La forêt labyrinthe'],
    chapTxt: ['Minou court à la mare. Les poissons savent où sont les premiers morceaux… mais d’abord, compte-les !', 'Dans le jardin, un lutin farceur a caché un morceau parmi des choses qui se ressemblent.', 'Pour traverser le pont arc-en-ciel, Minou doit trouver la couleur qui vient ensuite.', 'Les morceaux de carte sont dans des boîtes. Ouvre-les de la plus petite à la plus grande !', 'Le trésor est tout près ! Trouve le seul chemin sans rocher.'],
    q: { compter: 'Combien de poissons ? Entoure le bon nombre.', intrus: 'Entoure celui qui est différent.', suite: 'Qu’est-ce qui vient ensuite ? Entoure la bonne couleur.', ordre: 'Écris 1, 2, 3… de la plus petite boîte à la plus grande.', chemin: 'Trace le chemin qui n’a pas de rocher.' },
    niveau: 'Niveau', piece: 'Morceau de carte',
    fin: 'Tu as trouvé le trésor !', finTxt: 'Minou est si content. Le coffre est rempli… de nouvelles énigmes pour demain !',
    diplome: 'Diplôme de Grand Explorateur', diplomeTxt: 'a résolu les 20 énigmes et trouvé le trésor avec Minou.', date: 'Date :',
    reponses: 'Corrigé (pour les grands)', bonus: 'Bonus : joue en ligne !',
    bonusTxt: 'La version interactive parle, fait des sons et s’adapte au niveau de ton enfant. Ouvre le lien reçu avec ton achat.',
    rep: { compter: n => `${n} poissons`, intrus: p => `le ${p}`, suite: c => c, ordre: s => `de gauche à droite : ${s}`, chemin: c => `le chemin ${c}` },
    pos: ['1er', '2e', '3e', '4e', '5e'], de: 'en partant de la gauche'
  }
}[LANGUE];
if (!T) { console.error('Langue inconnue : utilise en ou fr'); process.exit(1); }
const NC = NOMS_COUL[LANGUE];

// ---------- Dessins ----------
const chat = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-34 -8 L-26 -46 L-6 -26 Z M34 -8 L26 -46 L6 -26 Z" fill="#f4a259" stroke="${P}" stroke-width="4" stroke-linejoin="round"/>
  <ellipse rx="42" ry="34" fill="#f4a259" stroke="${P}" stroke-width="4"/>
  <ellipse cx="-14" cy="-4" rx="5" ry="7" fill="${P}"/><ellipse cx="14" cy="-4" rx="5" ry="7" fill="${P}"/>
  <ellipse cy="8" rx="5" ry="3.5" fill="#ec6fa7"/><path d="M-10 15 Q0 24 10 15" fill="none" stroke="${P}" stroke-width="3" stroke-linecap="round"/></g>`;
const poisson = (x, y, c, s = 1, inv = false) => `<g transform="translate(${x} ${y}) scale(${inv ? -s : s} ${s})"><path d="M18 0 l14 -10 v20 z" fill="${c}" stroke="${P}" stroke-width="3" stroke-linejoin="round"/><ellipse rx="20" ry="12" fill="${c}" stroke="${P}" stroke-width="3"/><circle cx="-9" cy="-3" r="3" fill="${P}"/></g>`;
const forme = (f, x, y, r, c) => f === 'rond' ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${P}" stroke-width="4"/>`
  : f === 'carre' ? `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="8" fill="${c}" stroke="${P}" stroke-width="4"/>`
  : `<path d="M${x} ${y - r} L${x + r} ${y + r * .8} L${x - r} ${y + r * .8} Z" fill="${c}" stroke="${P}" stroke-width="4" stroke-linejoin="round"/>`;
const NOM_FORME = { en: { rond: 'circle', carre: 'square', tri: 'triangle' }, fr: { rond: 'rond', carre: 'carré', tri: 'triangle' } }[LANGUE];
const etoile5 = (x, y, r, c) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return `<path d="${d}Z" fill="${c}" stroke="${P}" stroke-width="2.5" stroke-linejoin="round"/>`; };

// ---------- Générateurs (même logique que la version interactive, adaptée au crayon) ----------
const GEN = {
  compter(niv) {
    const nb = Math.min(2 + niv, 10), places = [];
    while (places.length < nb) { const p = [H(40, 360), H(95, 205)]; if (places.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 50)) places.push(p); }
    let s = `<rect width="400" height="300" fill="#e7f7ff"/><rect y="70" width="400" height="160" rx="18" fill="#9fd8ff" stroke="${P}" stroke-width="4"/>`;
    places.forEach(([x, y], i) => s += poisson(x, y, COUL[i % 6], niv >= 4 ? .85 : 1, i % 2 === 1));
    if (niv >= 4) for (let c = 0; c < H(1, 2); c++) s += `<g transform="translate(${H(60, 340)} 216)"><ellipse rx="16" ry="10" fill="#ff8f8f" stroke="${P}" stroke-width="3"/><path d="M-16 -2 l-8 -8 M16 -2 l8 -8" stroke="${P}" stroke-width="3"/></g>`;
    const opts = melange([nb, nb - 1, nb + 1]);
    opts.forEach((v, i) => s += `<circle cx="${110 + i * 90}" cy="268" r="26" fill="#fff" stroke="${P}" stroke-width="4"/><text x="${110 + i * 90}" y="280" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="30" fill="${P}">${v}</text>`);
    return { type: 'compter', svg: s, rep: T.rep.compter(nb) };
  },
  intrus(niv) {
    const n = niv <= 2 ? 3 : niv <= 3 ? 4 : 5, formes = ['rond', 'carre', 'tri'];
    const base = { f: formes[H(0, 2)], c: COUL[H(0, 5)] };
    const mode = niv <= 2 ? 'forme' : 'couleur';
    const autre = mode === 'forme' ? { f: formes.filter(x => x !== base.f)[H(0, 1)], c: base.c } : { f: base.f, c: COUL.filter(x => x !== base.c)[H(0, 4)] };
    const k = H(0, n - 1), pas = 360 / n;
    let s = `<rect width="400" height="300" fill="#fff4e0"/>${chat(200, 75, .7)}`;
    for (let i = 0; i < n; i++) { const it = i === k ? autre : base; s += forme(it.f, 20 + pas / 2 + i * pas, 205, n >= 5 ? 26 : 30, it.c); }
    const quoi = mode === 'forme' ? NOM_FORME[autre.f] : NOM_FORME[base.f] + ' ' + NC[COUL.indexOf(autre.c)];
    return { type: 'intrus', svg: s, rep: T.rep.intrus(`${quoi} (${T.pos[k]} ${T.de})`) };
  },
  suite(niv) {
    const motifs = niv <= 1 ? ['AB'] : niv <= 2 ? ['ABC', 'AAB'] : ['ABB', 'ABCD', 'AABB'];
    const m = motifs[H(0, motifs.length - 1)], lettres = [...new Set(m)], c = melange(COUL).slice(0, lettres.length);
    const carte = Object.fromEntries(lettres.map((l, i) => [l, c[i]]));
    const longueur = Math.min(m.length * 2 + (niv >= 3 ? 1 : 0), 7);
    const suiteL = Array.from({ length: longueur + 1 }, (_, i) => m[i % m.length]);
    const bonne = carte[suiteL[longueur]], pas = 340 / (longueur + 1), r = Math.min(24, pas / 2 - 4);
    let s = `<rect width="400" height="300" fill="#f5efff"/>`;
    suiteL.slice(0, longueur).forEach((l, i) => s += `<circle cx="${30 + pas / 2 + i * pas}" cy="100" r="${r}" fill="${carte[l]}" stroke="${P}" stroke-width="4"/>`);
    const xq = 30 + pas / 2 + longueur * pas;
    s += `<circle cx="${xq}" cy="100" r="${r}" fill="#fff" stroke="${P}" stroke-width="4" stroke-dasharray="6 5"/><text x="${xq}" y="110" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="${P}">?</text>`;
    const opts = melange([bonne, ...melange(COUL.filter(x => x !== bonne)).slice(0, niv >= 3 ? 3 : 2)]), pasO = 360 / opts.length;
    opts.forEach((col, i) => s += `<circle cx="${20 + pasO / 2 + i * pasO}" cy="228" r="30" fill="${col}" stroke="${P}" stroke-width="4"/>`);
    return { type: 'suite', svg: s, rep: T.rep.suite(NC[COUL.indexOf(bonne)]) };
  },
  ordre(niv) {
    const n = niv <= 1 ? 3 : niv <= 3 ? 4 : 5, ecart = niv <= 2 ? 18 : niv <= 3 ? 12 : 9;
    const tailles = Array.from({ length: n }, (_, i) => 30 + i * ecart), pos = melange(tailles), pas = 360 / n;
    let s = `<rect width="400" height="300" fill="#eefbe4"/><rect y="236" width="400" height="64" fill="#a7d97a" stroke="${P}" stroke-width="4"/>`;
    pos.forEach((t, i) => { const x = 20 + pas / 2 + i * pas;
      s += `<rect x="${x - t / 2}" y="${236 - t}" width="${t}" height="${t}" rx="6" fill="${COUL[(i + 1) % 6]}" stroke="${P}" stroke-width="4"/><path d="M${x - t / 2} ${236 - t * .6} h${t}" stroke="${P}" stroke-width="3"/>
        <rect x="${x - 17}" y="248" width="34" height="34" rx="6" fill="#fff" stroke="${P}" stroke-width="3"/>`; });
    return { type: 'ordre', svg: s, rep: T.rep.ordre(pos.map(t => tailles.indexOf(t) + 1).join(' - ')) };
  },
  chemin(niv) {
    const n = niv <= 2 ? 3 : 4, ys = n === 3 ? [55, 150, 245] : [40, 115, 190, 265], libre = H(0, n - 1);
    let s = `<rect width="400" height="300" fill="#fff7d6"/>${chat(55, 150, .55)}
      <g transform="translate(350 150)"><rect x="-28" y="-16" width="56" height="38" rx="6" fill="#b5651d" stroke="${P}" stroke-width="4"/><path d="M-28 -16 q28 -24 56 0" fill="#d9893a" stroke="${P}" stroke-width="4"/><rect x="-6" y="-3" width="12" height="12" rx="2" fill="#ffd60a" stroke="${P}" stroke-width="3"/></g>`;
    ys.forEach((y, i) => {
      const d = `M88 150 C150 ${y} 260 ${y} 318 150`, t = .5, cy = (1 - t) ** 3 * 150 + 3 * (1 - t) ** 2 * t * y + 3 * (1 - t) * t ** 2 * y + t ** 3 * 150;
      const petit = niv >= 4, rx = petit ? H(235, 260) : H(185, 215), rt = petit ? 12 : 19, ry = petit ? y + (150 - y) * .33 : cy;
      s += `<path d="${d}" fill="none" stroke="${P}" stroke-width="18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${COUL[i]}" stroke-width="11" stroke-linecap="round"/>
        ${i === libre ? '' : `<ellipse cx="${rx}" cy="${ry}" rx="${rt + 4}" ry="${rt}" fill="#8d8d8d" stroke="${P}" stroke-width="4"/>`}`;
    });
    return { type: 'chemin', svg: s, rep: T.rep.chemin(NC[libre]) };
  }
};
const ORDRE_CHAP = ['compter', 'intrus', 'suite', 'ordre', 'chemin'];

// ---------- Assemblage des pages ----------
const pages = [], corrige = [];
const pied = n => `<div class="pied">${n}</div>`;
let num = 1;
pages.push(`<section class="page couverture">
  <div class="ruban">${T.age}</div>
  <h1>${T.titre}</h1><p class="sous">${T.sous}</p>
  <svg viewBox="0 0 400 300" class="grand">${'<rect width="400" height="300" rx="20" fill="#fff3c4"/>'}${chat(140, 170, 1.4)}
    <g transform="translate(290 185) scale(1.4)"><rect x="-30" y="-18" width="60" height="40" rx="6" fill="#b5651d" stroke="${P}" stroke-width="4"/><path d="M-30 -18 q30 -26 60 0" fill="#d9893a" stroke="${P}" stroke-width="4"/><rect x="-6" y="-4" width="12" height="12" rx="2" fill="#ffd60a" stroke="${P}" stroke-width="3"/></g>
    ${[[60, 50], [330, 60], [250, 40], [40, 250], [360, 260]].map(([x, y], i) => etoile5(x, y, 14, COUL[i % 6])).join('')}</svg>
  <p class="nom-enfant">${T.par} <span></span></p></section>`);
pages.push(`<section class="page"><h2>${T.titre}</h2>${T.intro.map(l => `<p class="recit">${l}</p>`).join('')}
  <svg viewBox="0 0 400 220" class="moyen"><rect width="400" height="220" rx="16" fill="#fff3c4"/>${chat(110, 130, 1.1)}
  ${Array.from({ length: 20 }, (_, i) => `<rect x="${200 + (i % 5) * 36}" y="${40 + Math.floor(i / 5) * 36}" width="32" height="32" rx="4" fill="#f1e3c0" stroke="${P}" stroke-width="2" transform="rotate(${H(-12, 12)} ${216 + (i % 5) * 36} ${56 + Math.floor(i / 5) * 36})"/>`).join('')}</svg>
  <p class="aide">${T.comment}</p>${pied(++num)}</section>`);
pages.push(`<section class="page"><h2>${T.suivi}</h2><p class="aide">${T.suiviTxt}</p>
  <svg viewBox="0 0 400 320" class="grand"><rect width="400" height="320" rx="16" fill="#f8ecd0" stroke="${P}" stroke-width="4"/>
  ${Array.from({ length: 20 }, (_, i) => { const x = 30 + (i % 5) * 70, y = 25 + Math.floor(i / 5) * 72; return `<rect x="${x}" y="${y}" width="60" height="60" rx="6" fill="#fff" stroke="${P}" stroke-width="3" stroke-dasharray="${i % 2 ? '0' : '6 4'}"/><text x="${x + 30}" y="${y + 40}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#c9b48a">${i + 1}</text>`; }).join('')}
  ${etoile5(350, 300, 0, '#fff')}</svg>${pied(++num)}</section>`);

let ennumero = 0;
ORDRE_CHAP.forEach((type, c) => {
  for (let k = 0; k < 4; k++) {
    ennumero++;
    const niv = k + 1 + (c >= 3 ? 1 : 0), e = GEN[type](niv);
    corrige.push([ennumero, T.chap[c], e.rep]);
    pages.push(`<section class="page">
      <div class="entete"><span class="chap">${T.chap[c]}</span><span class="niv">${T.niveau} ${niv} ${'<b>●</b>'.repeat(Math.min(niv, 5))}</span></div>
      ${k === 0 ? `<p class="recit">${T.chapTxt[c]}</p>` : ''}
      <h3><span class="num">${ennumero}</span> ${T.q[type]}</h3>
      <svg viewBox="0 0 400 300" class="enigme">${e.svg}</svg>
      <p class="piece">${T.piece} ${ennumero} / 20 ✎</p>${pied(++num)}</section>`);
  }
});
pages.push(`<section class="page fin"><h2>${T.fin}</h2><p class="recit">${T.finTxt}</p>
  <svg viewBox="0 0 400 260" class="grand"><rect width="400" height="260" rx="18" fill="#fff3c4"/>${chat(130, 160, 1.2)}
  <g transform="translate(285 170) scale(1.5)"><rect x="-30" y="-18" width="60" height="40" rx="6" fill="#b5651d" stroke="${P}" stroke-width="4"/><path d="M-30 -18 q30 -40 60 0" fill="#ffd60a" stroke="${P}" stroke-width="4"/></g>
  ${Array.from({ length: 8 }, (_, i) => etoile5(220 + Math.cos(i) * 110, 90 + Math.sin(i * 1.7) * 50, 10, COUL[i % 6])).join('')}</svg>${pied(++num)}</section>`);
pages.push(`<section class="page diplome"><div class="cadre"><h2>${T.diplome}</h2>
  <p class="ligne"></p><p class="recit">${T.diplomeTxt}</p>
  <svg viewBox="0 0 400 140" class="petit">${chat(200, 80, .9)}${etoile5(90, 70, 26, '#ffd60a')}${etoile5(310, 70, 26, '#ffd60a')}</svg>
  <p class="aide">${T.date} ____________________</p></div>${pied(++num)}</section>`);
pages.push(`<section class="page"><h2>${T.reponses}</h2><table>${corrige.map(([n, ch, r]) => `<tr><td>${n}</td><td>${ch}</td><td>${r}</td></tr>`).join('')}</table>
  <div class="bonus"><h3>${T.bonus}</h3><p>${T.bonusTxt}</p></div>${pied(++num)}</section>`);

const html = `<!doctype html><html lang="${LANGUE}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;700&display=swap" rel="stylesheet">
<style>
@page{size:Letter;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Nunito,sans-serif;color:${P}}
.page{position:relative;width:8.5in;height:11in;padding:.6in .65in .7in;page-break-after:always;background:#fffaf0;border:10px solid #ffe08a;display:flex;flex-direction:column;align-items:center;gap:12px;overflow:hidden}
h1{font:800 54px/1.05 "Baloo 2",sans-serif;margin:30px 0 0;text-align:center;color:#7c3aed}
h2{font:800 38px/1.1 "Baloo 2",sans-serif;margin:0;text-align:center}
h3{font:800 25px/1.25 "Baloo 2",sans-serif;margin:4px 0;text-align:center;display:flex;gap:12px;align-items:center}
.num{display:inline-grid;place-items:center;min-width:44px;height:44px;border-radius:50%;background:${P};color:#fff;font-size:22px}
.sous{font:700 24px/1 Nunito;margin:0}
.ruban{background:#ff4d8d;color:#fff;font:800 17px/1 "Baloo 2";padding:9px 18px;border-radius:999px;border:3px solid ${P}}
svg.grand{width:100%;max-height:5.6in}
svg.moyen{width:92%}
svg.enigme{width:100%;border:4px solid ${P};border-radius:18px;background:#fff;margin-top:6px}
svg.petit{width:80%}
.recit{font-size:21px;line-height:1.45;margin:0;text-align:center;max-width:6.6in}
.aide{font-size:17px;text-align:center;margin:0;max-width:6.6in;opacity:.85}
.nom-enfant{font:700 20px Nunito;margin-top:auto;width:100%;display:flex;gap:10px;align-items:flex-end}
.nom-enfant span{flex:1;border-bottom:3px dotted ${P};height:26px}
.entete{width:100%;display:flex;justify-content:space-between;align-items:center;font:800 18px "Baloo 2"}
.chap{background:#7c3aed;color:#fff;padding:6px 14px;border-radius:999px}
.niv b{color:#ff9f1c;margin-left:2px}
.piece{margin-top:auto;font:800 18px "Baloo 2";border:3px dashed ${P};border-radius:12px;padding:8px 16px}
.pied{position:absolute;bottom:.25in;left:0;right:0;text-align:center;font:700 14px Nunito;opacity:.6}
.diplome .cadre{border:6px double ${P};border-radius:24px;padding:40px 30px;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:24px;background:#fff}
.ligne{width:80%;border-bottom:3px solid ${P};height:40px;margin:0}
table{width:100%;border-collapse:collapse;font-size:15px}
td{border-bottom:1px solid #e8dcc0;padding:6px 6px}
td:first-child{font-weight:800;width:40px}
.bonus{margin-top:auto;border:3px solid ${P};border-radius:16px;padding:14px 18px;background:#e6fbd8;width:100%}
.bonus h3{justify-content:center;margin:0 0 4px}
.bonus p{margin:0;text-align:center}
</style></head><body>${pages.join('\n')}</body></html>`;

(async () => {
  const dossier = path.join(__dirname, 'pdf'); fs.mkdirSync(dossier, { recursive: true });
  const fichierHtml = path.join(dossier, `minou-tresor-${LANGUE}.html`);
  fs.writeFileSync(fichierHtml, html);
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + fichierHtml); await p.waitForTimeout(1500);
  const sortie = path.join(dossier, `minou-tresor-${LANGUE}.pdf`);
  await p.pdf({ path: sortie, format: 'Letter', printBackground: true, preferCSSPageSize: true });
  await b.close();
  console.log('PDF :', sortie, '|', pages.length, 'pages |', Math.round(fs.statSync(sortie).size / 1024), 'Ko');
})();
