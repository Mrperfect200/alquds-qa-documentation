const fs = require('fs');
function csv(rows){return '\uFEFF'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\r\n');}
const txt = fs.readFileSync('D:/qdus.everon/QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.md','utf8');
const rows = txt.split('\n').filter(l=>l.startsWith('|')).filter(l=>!/^\|\s*معرف/.test(l) && !/^\|[-\s|:]+\|$/.test(l));
const out = [['معرف الوحدة','اسم الوحدة','معرف الميزة','اسم الميزة','الوصف','الأدوار','الإجراءات الرئيسية','حقول الإدخال','الاعتماديات','حالة الاستكشاف','الدليل','ملاحظات']];
rows.forEach(l=>out.push(l.split('|').slice(1,-1).map(c=>c.trim())));
fs.writeFileSync('D:/qdus.everon/QA-Documentation-AR/01-Module-Inventory/Module-Feature-Inventory-AR.csv', csv(out));
console.log('rows:', out.length-1);
