const fs = require('fs');

const filePath = 'C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js';
let content = fs.readFileSync(filePath, 'utf8');

// Replace category 'all' icon and fallback logo icon
content = content.replace(/data-lucide="shopping-bag"/g, 'data-lucide="utensils"');
content = content.replace(/data-lucide="gem"/g, 'data-lucide="utensils"');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Saved app.js updates.');
