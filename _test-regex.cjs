const fs = require('fs');
const p = 'C:/Users/Administrator/AppData/Local/Programs/Capy/resources/renderer/assets/palette-DB6e5Yhl.js';
const s = fs.readFileSync(p, 'utf8');
const i = s.indexOf('Ask Capy to build');
console.log(JSON.stringify(s.slice(i - 40, i + 70)));
const re = /(["'`])((?:\\.|(?!\1)[^\\\n]){2,90})\1/g;
let m, c = 0;
while ((m = re.exec(s))) {
  if (m[2].includes('Ask Capy')) { console.log('MATCH', JSON.stringify(m[2])); c++; }
}
console.log('matches', c, 'total', (s.match(re) || []).length);
