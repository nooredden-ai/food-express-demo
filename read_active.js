const fs = require('fs');
const path = require('path');

const root = 'C:\\Users\\ADMIN\\Desktop\\Clouthes';

const settings = JSON.parse(fs.readFileSync(path.join(root, 'data', 'settings.json'), 'utf8'));
const categories = JSON.parse(fs.readFileSync(path.join(root, 'data', 'categories.json'), 'utf8'));
const products = JSON.parse(fs.readFileSync(path.join(root, 'data', 'products.json'), 'utf8'));

console.log('=== Active Store Settings ===');
console.log('Store Name:', settings[0]?.name || settings.name);

console.log('\n=== Active Categories ===');
categories.forEach(c => console.log(`- ${c.name} (${c.id})`));

console.log('\n=== First 5 Products ===');
products.slice(0, 5).forEach(p => console.log(`- ${p.name} (${p.category})`));
