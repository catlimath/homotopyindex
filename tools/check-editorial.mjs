// These are review prompts. Only a reader can distinguish a space from a spectrum.
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
const spectrumLabel = /\b(?:(?:Morava\s+\$?[KE](?:_[a-z0-9]+)?\$?|(?:real|complex|periodic)\s+\$?K\$?|Brown[-– ]Peterson)[- ‑–]+(?:co)?homology)\b/i;
function checkPrime(path,line,i) {
  // Review rather than reject, since evaluation at a number can be literal.
  if(/\bat (?:\$\d+\$|\d+\b|(?:two|three|five|seven|eleven|thirteen)\b)/i.test(line))
    console.log(path+':'+(i+1),'prime? prefer “at $p=2$” or “at the prime $2$”',line.slice(0,100));
}
function checkName(path,line,i) {
  if(spectrumLabel.test(line.replace(/\]\([^)]+\)/g,"]"))){
    console.error(path+':'+(i+1),'use $K(n)$, $E_n$, KU, KO, or BP before homology or cohomology',line.slice(0,100));
    process.exitCode=1;
  }
}
const checks = [
  [/\$[A-Z]\s*=\s*(?:E(?:_[*0]|\^\*)|\\pi_0\s*E|\\mathbb\{CP\}\^\\infty)(?=\$|[,( ])/,'use the standard notation directly?'],
  [/\\wedge\b|(?:^|[^a-zA-Z\\])S(?:\^|\$)/, 'space or spectrum?'],
  [/\bF\([^,()]+,[^()]+\)/,'formal group addition?'],
  [/\\times\b(?!\s*(?:B[US]|\\mathbb|\\mathrm|\\operatorname|\\mathcal|\\mathit|X\b|Y\b|\\det|\\mathrm))/, 'product of spaces or external product of classes?'],
  [/^### (?:Proof|Verification|Explanation)\b(?!.*\{\.explanation\})/, 'collapse the derivation?']
];
function review(path) {
  if(statSync(path).isDirectory()){
    for(const file of readdirSync(path))review(join(path,file));
  }else if(path.endsWith('.md') || path.endsWith('page.yml')){
    let body=false, groups=false, start=0, rows=[];
    for(const [i,line] of readFileSync(path,'utf8').split('\n').entries()){
      if(line.startsWith('# '))body=true;
      if(/^\w+:/.test(line))groups=line.startsWith('sectionGroups:');
      if(body || groups || line.startsWith('- [') || /^(title|display|crossReferenceTitle|description|group):/.test(line))
        checkPrime(path,line.replace(/^- \[.*?\]\(.*?\) — /,''),i);
      if(line==='## Sources')body=false;
      if(body || /^(title|display|crossReferenceTitle|description):/.test(line))checkName(path,line,i);
      if(!body)continue;
      if(line.includes('$$\\begin{aligned}')){start=i+1;rows=[];}
      if(start)rows.push(line);
      if(start && line.includes('\\end{aligned}$$')){
        const display=rows.join('\n');
        if(/\\(?:long)?mapsto/.test(display) && /\\colon/.test(display)
            && (display.match(/\\(?:longrightarrow|hookrightarrow|to\b)/g) || []).length<2)
          console.log(path+':'+start,'check concrete presentation of the map');
        start=0;
      }
      for(const [pattern,reason] of checks)if(pattern.test(line))
        console.log(path+':'+(i+1), reason, line.slice(0,100));
    }
  }
}
if(process.argv.length<3)throw Error('Specify at least one content file or directory');
for(const path of process.argv.slice(2))review(path);
