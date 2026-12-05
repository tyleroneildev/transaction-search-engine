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
  ['Alex Morgan', 'Transfer', 'debit', 10, 500, 'E-transfer'],
  ['Jordan Lee', 'Transfer', 'credit', 10, 500, 'E-transfer'],
  ['Taylor Chen', 'Transfer', 'debit', 20, 800, 'E-transfer'],
  ['Sam Patel', 'Transfer', 'credit', 20, 800, 'E-transfer'],
  ['Credit Card Provider', 'Bills', 'debit', 50, 1500, 'Bill payment'],
  ['City Water', 'Utilities', 'debit', 30, 150, 'Bill payment'],
  ['Government Benefits', 'Income', 'credit', 100, 1200, 'Direct deposit'],
  ['Savings Account', 'Transfer', 'debit', 50, 1000, 'Bank transfer'],
  ['Savings Account', 'Transfer', 'credit', 50, 1000, 'Bank transfer'],
  ['ATM Withdrawal', 'Cash', 'debit', 20, 300, 'Cash withdrawal'],
];
const rows = Array.from({ length: 100000 }, (_, i) => {
  const [merchant, category, type, min, max, specifiedMethod] = transactionTypes[Math.floor(random() * transactionTypes.length)];
  const date = new Date(Date.UTC(2026, 0, 1 + Math.floor(random() * 365))).toISOString().slice(0, 10);
  const method = specifiedMethod ?? (category === 'Utilities' || category === 'Insurance' ? 'Bill payment' : category === 'Income' ? 'Direct deposit' : type === 'credit' ? 'Credit' : 'Card payment');
  const amount = (min + random() * (max - min)).toFixed(2);
  return `TXN-${String(i + 1).padStart(6, '0')},${date},${merchant},${category},${amount},${type},${method}`;
});
for (let i = rows.length - 1; i > 0; i--) {
  const j = Math.floor(random() * (i + 1));
  [rows[i], rows[j]] = [rows[j], rows[i]];
}
writeFileSync('public/transactions.csv', 'id,date,merchant,category,amount,type,method\n' + rows.join('\n') + '\n');
