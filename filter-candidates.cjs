const fs = require('fs');
const rows = JSON.parse(fs.readFileSync('D:/capy-zh/candidates.json', 'utf8'));

const blockWords = /(capy\.ai|https?:|localhost|Content-Type|User-Agent|application\/|text\/|Bearer|token|base64|utf-8|sha256|\.json|\.js|\.ts|\.css|\.html|\.png|\.svg)/i;
const noise = /(parsePatchContent|StringTree|VideoSample|A_PCM|structural codec|redacted value|schema issues|Options must be|must be a|is not a function|Cannot read|undefined is not|Expected |Unexpected |Unhandled|deprecated|webpack|chunk|hydrat)/i;

function ok(s) {
  if (s.length < 3 || s.length > 70) return false;
  if (!/[A-Za-z]/.test(s)) return false;
  if (/[<>{}]/.test(s)) return false;
  if (/[:/\\_=%@*^~|]/.test(s)) return false;
  if (blockWords.test(s) || noise.test(s)) return false;
  if (/^M[\d.\- ]/.test(s)) return false;                  // SVG path
  if (/^[A-Z0-9-]{2,8}$/.test(s)) return false;              // 代码/编号
  if (/^[a-z]/.test(s) && !/[.!?]$/.test(s)) return false;   // 小写开头且无句末标点
  if (!/\s/.test(s) && !/[.!?]$/.test(s) && !/^[A-Z][a-z]{2,}$/.test(s)) return false;
  if (/[a-z][A-Z]/.test(s)) return false;                    // camelCase
  if (/\b(flex|grid|gap-|px-|py-|text-xs|text-sm|text-base|font-|items-|justify-|rounded|absolute|relative|truncate|shrink-|min-w|min-h|max-w|max-h|tabular-nums|pointer-events|inset-|ml-auto|h-\d|w-\d|bg-|border|opacity|overflow)\b/.test(s)) return false;
  if (/\b(markup|source|meta|entity|support|storage|keyword|constant|variable|string|punctuation|comment)\./.test(s)) return false;
  return true;
}

const list = rows.filter(r => ok(r.s));
fs.writeFileSync('D:/capy-zh/candidates-ui.json', JSON.stringify(list, null, 1), 'utf8');
console.log('ui candidates:', list.length);
console.log(list.slice(0, 400).map(r => r.c + '\t' + r.s).join('\n'));
