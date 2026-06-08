const fs = require('fs');

const appContent = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js', 'utf8');
const lines = appContent.split('\n');
console.log('=== app.js Category Rendering ===');
lines.forEach((line, idx) => {
  if (line.includes('categories-container') || line.includes('renderCategories') || line.includes('category-')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
