const fs = require('fs');
const content = fs.readFileSync('c:/Users/Sanjay S/Desktop/new/src/data/problems.ts', 'utf8');
const titles = content.match(/title: '(.*?)'/g).map(t => t.match(/'(.*?)'/)[1]);
const counts = {};
titles.forEach(t => counts[t] = (counts[t] || 0) + 1);
const duplicates = Object.keys(counts).filter(t => counts[t] > 1);
if (duplicates.length > 0) {
    console.log('Duplicates found:', duplicates);
} else {
    console.log('No duplicates found in 55 problems.');
}
