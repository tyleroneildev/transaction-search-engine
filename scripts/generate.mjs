import { writeFileSync } from 'node:fs';
let seed = 42;
const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const merchants = [['Starbucks','Food'],['Amazon','Shopping'],['Metro','Groceries'],['Shell','Transport'],['Employer','Income']];
const rows = Array.from({length:100000}, (_, i) => { const [merchant, category] = merchants[Math.floor(random()*merchants.length)]; const date = new Date(Date.UTC(2026,0,1+Math.floor(random()*365))).toISOString().slice(0,10); return `TXN-${String(i+1).padStart(6,'0')},${date},${merchant},${category},${(random()*500+1).toFixed(2)},${category === 'Income' ? 'credit' : 'debit'}`; });
for (let i=rows.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [rows[i],rows[j]]=[rows[j],rows[i]]; }
writeFileSync('public/transactions.csv', 'id,date,merchant,category,amount,type\n'+rows.join('\n')+'\n');
