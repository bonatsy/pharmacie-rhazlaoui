// Corrige des COPIES des livres GPT. Usage : node corrige.cjs <christmas.html> <strategy.html>
// Les originaux ne sont jamais modifiés : tout est écrit dans ce dossier.
const fs = require('fs'), path = require('path');
const OUT = __dirname;
const [noelSrc, stratSrc] = process.argv.slice(2);
function rep(s, a, b, label) { if (!s.includes(a)) throw new Error('Introuvable : ' + label); return s.split(a).join(b); }

// --- Commun : découpe des phrases sans « lookbehind » (vieux Safari), lecture des réponses, sons
const oldSplit = "panel.querySelector('p').textContent.split(/\\n+|(?<=[.!?])\\s+(?=[A-Z“])/)";
const newSplit = "phrases(panel.querySelector('p').textContent),...choixLus()";
const helpers = `
function phrases(t){return t.replace(/([.!?][”"’]?)\\s+(?=[A-Z“])/g,'$1\\n').split(/\\n+/)}
const MOTS={'🌲':' tree ','❄️':' snowflake ','❄':' snowflake ','💧':' water drop ','🟥':' red ','🟦':' blue ','↑':' up ','←':' left ','→':' right ','••':' two dots ','—':' line ','•':' pause ','○':'','·':' and '}
function dicible(t){for(const k in MOTS)t=t.split(k).join(MOTS[k]);return t.replace(/\\s+/g,' ').trim()}
function choixLus(){const b=[...panel.querySelectorAll('button[data-choix]')].map(x=>dicible(x.dataset.choix));return b.length?['Choose: '+b.join(', or ')+'.']:[]}
let audio;function son(ok){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();const t=audio.currentTime;(ok?[523,659,784]:[330,262]).forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t+i*.11);g.gain.exponentialRampToValueAtTime(.18,t+i*.11+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.11+.3);o.connect(g).connect(audio.destination);o.start(t+i*.11);o.stop(t+i*.11+.32)})}catch(e){}}
`;
function commun(s) {
  s = rep(s, oldSplit, newSplit, 'découpe des phrases');
  s = rep(s, "picker.onchange=speed.onchange", helpers + "picker.onchange=speed.onchange", 'ancrage des helpers');
  return s;
}

// ================= NOËL =================
let n = fs.readFileSync(noelSrc, 'utf8');
n = commun(n);
// texte des réponses lisible par la voix + sons + « essaie encore »
n = rep(n, "function btn(label,action,cls=''){let el=document.createElement('button');el.textContent=label;el.onclick=action;el.className=cls;panel.append(el)}",
  "function btn(label,action,cls='',choix=false){let el=document.createElement('button');el.textContent=label;el.onclick=action;el.className=cls;if(choix)el.dataset.choix=label;panel.append(el)}", 'btn');
n = rep(n, "if(m===1){for(let k of order(b,j))btn(q[k],()=>k===2?go(n+1):go(n,true));",
  "if(m===1){for(let k of order(b,j))btn(q[k],()=>{son(k===2);k===2?go(n+1,false,true):go(n,true)},'',true);", 'boutons de réponse');
n = rep(n, "function go(n,hint=false){", "function go(n,hint=false,bravo=false){", 'go');
n = rep(n, "show('BOOK '+(b.id+1)+'   /   PAGE '+(n+1)+' OF '+total,title,story+(hint?'\\n\\nHint: '+q[4]:''))",
  "show('BOOK '+(b.id+1)+'   /   PAGE '+(n+1)+' OF '+total,title,(bravo?'Correct! Well done.\\n\\n':'')+story+(hint?'\\n\\nNot quite. Try again!\\nHint: '+q[4]:''))", 'message bravo / essaie encore');
// livre vendu seul : bon titre d'onglet, pas d'étagère trompeuse
n = rep(n, "function home(){document.getElementById('controls').hidden=true;",
  "function home(){if(library.length===1)return cover(library[0]);document.getElementById('controls').hidden=true;", 'étagère livre seul');
n = rep(n, "library.length===1?cover(library[0]):home()",
  "if(library.length===1)document.title=library[0].title+' · Winter Reading Club';library.length===1?cover(library[0]):home()", 'titre onglet');
n = rep(n, "btn('Read this book',()=>openBook(x));btn('Bookshelf',home)}", "btn('Read this book',()=>openBook(x));if(library.length>1)btn('Bookshelf',home)}", 'bouton Bookshelf');
// corrections de texte
const T = [
 ['Mia brushed snow off his ears.', 'Mia and her little brother Noah brushed snow off his ears.', 'Livre 1 : Noah présenté'],
 ['Noah drew a little map.', 'Noah parked his sled and drew a little map.', 'Livre 1 : le traîneau de Noah'],
 ['A brown ear peeked out. Then another. Pip squeezed Mia’s hand with his nose.', 'A brown ear peeked out of the reeds. It was only a rabbit! Pip giggled and trotted on.', 'Livre 1 : le troupeau ne se retrouve pas trop tôt'],
 ['Under the bench, four elves held up eight loose buttons. Each coat needed the same number.', 'Under the bench, four elves held up four coats and eight loose buttons. Each coat needed the same number.', 'Livre 2 : nombre de manteaux'],
 ['Its cars were numbered 5, 10, 15 and one more.', 'Its cars were numbered 5, 10, 15 and one more. The tools ride in that last car.', 'Livre 2 : wagon des outils'],
 ['Santa brought three little ramps. The doorway was six blocks wide. The ramp must fit exactly.', 'Santa brought ramp pieces two, three and four blocks long. The doorway was six blocks wide. Two pieces must fit exactly.', 'Livre 2 : rampes'],
 ['Behind blue, three circles waited in a final lock. Pip warmed them with his breath.', 'Behind blue stood the castle’s front door. Frost covered its lock.', 'Livre 5 : serrure en double'],
 ['The keeper had twelve beds, one for each dog. A quarter were empty.', 'The keeper had twelve dog beds. A quarter of them were empty. Every other bed held one dog.', 'Livre 6 : lits'],
 ['“Null means silence,” said the keeper.', '“Null means nothing,” said the keeper. “No noise at all for these crates.”', 'Livre 6 : null'],
];
for (const [a, b, l] of T) n = rep(n, a, b, l);
fs.writeFileSync(path.join(OUT, 'Christmas_v5_corrige.html'), n);
// un fichier par livre, tiré de la collection corrigée
const lib = JSON.parse(n.match(/const library=(\[.*?\])\n/s)[1]);
lib.forEach((d, i) => fs.writeFileSync(path.join(OUT, `Book_${i + 1}_corrige.html`),
  n.replace(/const library=\[.*?\]\n/s, 'const library=' + JSON.stringify([d]) + '\n')));

// ================= STRATÉGIE =================
let s = fs.readFileSync(stratSrc, 'utf8');
s = commun(s);
s = rep(s, "function cost(o){return o[1]+' '+b.x+' · '+o[2]+' '+b.y}",
  "function un(k,w){return k+' '+(k===1?w.replace(/s$/,''):w)}\nfunction cost(o){return un(o[1],b.x)+' · '+un(o[2],b.y)}", 'pluriels');
s = rep(s, "[a<0?(-a)+' more '+b.x:'',c<0?(-c)+' more '+b.y:'']", "[a<0?un(-a,b.x).replace(' ',' more '):'',c<0?un(-c,b.y).replace(' ',' more '):'']", 'pluriels échec');
s = rep(s, "t.o.forEach((o,k)=>panel.insertAdjacentHTML('beforeend','<button onclick=\"turn([...path,'+k+'])\">'",
  "t.o.forEach((o,k)=>panel.insertAdjacentHTML('beforeend','<button data-choix=\"'+o[0]+' for '+cost(o)+'\" onclick=\"turn([...path,'+k+'])\">'", 'choix lisibles');
s = rep(s, "function turn(p){stopVoice();path=p;let {a,c,notes,fail,done}=state(b,p)",
  "function turn(p){stopVoice();if(p.length>path.length){const z=state(b,p);if(z.fail||z.done)son(z.done&&!z.fail)}path=p;let {a,c,notes,fail,done}=state(b,p)", 'son fin de mission');
s = rep(s, "\"ask\":\"Which lab service saves the most minutes per credit?\"",
  "\"ask\":\"Three lab services tie for the most minutes saved per credit. Can you find all three?\"", 'Echo Room : égalité');
s = rep(s, "library.length===1?openStory(0):shelf()", "if(library.length===1)document.title=library[0].title+' · Strategy Club';library.length===1?openStory(0):shelf()", 'titre onglet');
fs.writeFileSync(path.join(OUT, 'Strategy_v2_corrige.html'), s);
const lib2 = JSON.parse(s.match(/const library=(\[.*?\])\nlet b/s)[1]);
lib2.forEach((d, i) => fs.writeFileSync(path.join(OUT, `Strategy_Book_${i + 1}_corrige.html`),
  s.replace(/const library=\[.*?\]\nlet b/s, 'const library=' + JSON.stringify([d]) + '\nlet b')));
console.log('OK :', fs.readdirSync(OUT).filter(f => f.endsWith('.html')).length, 'fichiers écrits dans', OUT);
