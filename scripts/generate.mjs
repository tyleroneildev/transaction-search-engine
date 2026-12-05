import { writeFileSync } from 'node:fs';

let seed = 42;
const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
const transactionTypes = [
  ['Starbucks', 'Food and drink', 'debit', 3, 25],
  ['Local Cafe', 'Food and drink', 'debit', 5, 35],
  ['Pizza Place', 'Food and drink', 'debit', 12, 65],
  ['Metro', 'Groceries', 'debit', 10, 220],
  ['Fresh Market', 'Groceries', 'debit', 8, 180],
  ['Amazon', 'Shopping', 'debit', 5, 350],
  ['Bookstore', 'Shopping', 'debit', 8, 90],
  ['Clothing Store', 'Shopping', 'debit', 15, 200],
  ['Shell', 'Transport', 'debit', 20, 100],
  ['Transit Pass', 'Transport', 'debit', 3, 130],
  ['Ride Share', 'Transport', 'debit', 8, 75],
  ['Electric Company', 'Utilities', 'debit', 45, 180],
  ['Internet Provider', 'Utilities', 'debit', 50, 120],
  ['Mobile Provider', 'Utilities', 'debit', 35, 100],
  ['Property Manager', 'Housing', 'debit', 900, 2400],
  ['Pharmacy', 'Health', 'debit', 5, 110],
  ['Dental Clinic', 'Health', 'debit', 60, 400],
  ['Cinema', 'Entertainment', 'debit', 12, 60],
  ['Streaming Service', 'Entertainment', 'debit', 10, 25],
  ['Gym', 'Fitness', 'debit', 25, 90],
  ['University', 'Education', 'debit', 50, 1500],
  ['Hotel', 'Travel', 'debit', 100, 500],
  ['Airline', 'Travel', 'debit', 100, 900],
  ['Insurance Provider', 'Insurance', 'debit', 50, 300],
  ['Charity', 'Donations', 'debit', 5, 100],
  ['Employer', 'Income', 'credit', 1200, 3500],
  ['Freelance Client', 'Income', 'credit', 100, 1500],
  ['Tax Refund', 'Refund', 'credit', 50, 1200],
  ['Store Refund', 'Refund', 'credit', 5, 200],
  ['Interest Payment', 'Interest', 'credit', 1, 40],
];
const rows = Array.from({ length: 100000 }, (_, i) => {
  const [merchant, category, type, min, max] = transactionTypes[Math.floor(random() * transactionTypes.length)];
  const date = new Date(Date.UTC(2026, 0, 1 + Math.floor(random() * 365))).toISOString().slice(0, 10);
  const amount = (min + random() * (max - min)).toFixed(2);
  return `TXN-${String(i + 1).padStart(6, '0')},${date},${merchant},${category},${amount},${type}`;
});
for (let i = rows.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [rows[i], rows[j]] = [rows[j], rows[i]];
}
writeFileSync('public/transactions.csv', 'id,date,merchant,category,amount,type\n' + rows.join('\n') + '\n');
