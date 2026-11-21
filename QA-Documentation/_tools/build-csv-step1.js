const fs = require('fs');
const path = require('path');
const base = 'D:/qdus.everon/QA-Documentation';

function csv(rows){ return '\uFEFF' + rows.map(r => r.map(c => '"' + String(c).replace(/"/g,'""') + '"').join(',')).join('\r\n'); }

// ---- 01 Module inventory CSV ----
const inv = fs.readFileSync(path.join(base,'01-Module-Inventory','Module-Feature-Inventory.md'),'utf8');
const tableRows = inv.split('\n').filter(l => l.startsWith('|')).filter(l => !/^\|\s*Module ID/.test(l) && !/^\|[-\s|:]+\|$/.test(l));
const invCsv = [['Module ID','Module Name','Feature ID','Feature Name','Description','User Roles','Main Actions','Input Fields','Dependencies','Discovery Status','Evidence','Notes']];
tableRows.forEach(l => { const cells = l.split('|').slice(1,-1).map(c => c.trim()); invCsv.push(cells); });
fs.writeFileSync(path.join(base,'01-Module-Inventory','Module-Feature-Inventory.csv'), csv(invCsv));

console.log('inventory csv rows:', invCsv.length - 1);
