// فحص سلامة CSV: عدد الحقول في كل صف = 16، والاقتباسات مغلقة
const fs = require('fs');
const raw = fs.readFileSync('QA-Documentation-AR/04-Test-Cases/Detailed-Test-Cases-AR.csv','utf8');
console.log('BOM present:', raw.charCodeAt(0) === 0xFEFF);
const lines = raw.replace(/\uFEFF/,'').split(/\r\n|\n/).filter(Boolean);
console.log('total lines (incl header):', lines.length);
function parseLine(l){
  const f=[]; let inQ=false, cur='';
  for(let i=0;i<l.length;i++){
    const c=l[i];
    if(c==='"'){ if(inQ && l[i+1]==='"'){cur+='"';i++;} else inQ=!inQ; }
    else if(c===',' && !inQ){ f.push(cur); cur=''; }
    else cur+=c;
  }
  f.push(cur); return f;
}
let ok=0, bad=0;
lines.forEach((l,idx)=>{ const f=parseLine(l); if(f.length===16) ok++; else { bad++; console.log('bad line',idx+1,'fields:',f.length, l.slice(0,80)); }});
console.log('rows with 16 fields:', ok, '| bad:', bad);
// RTM check
const r = fs.readFileSync('QA-Documentation-AR/05-Traceability/مصفوفة-التتبع.csv','utf8');
const rl = r.replace(/\uFEFF/,'').split(/\r\n|\n/).filter(Boolean);
let rok=0;
rl.forEach(l=>{ if(parseLine(l).length===8) rok++; });
console.log('RTM lines with 8 fields:', rok, 'of', rl.length);
