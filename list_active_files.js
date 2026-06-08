const fs = require('fs');
const path = require('path');

const root = 'C:\\Users\\ADMIN\\Desktop\\Clouthes';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    // skip node_modules and .git
    if (file === 'node_modules' || file === '.git' || file === '.gemini') return;
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(fullPath));
    } else {
      if (file.endsWith('.html') || file.endsWith('.css') || file.endsWith('.js') || file.endsWith('.json')) {
        results.push(fullPath);
      }
    }
  });
  return results;
}

try {
  const allFiles = walk(root);
  console.log('=== All files in active Clouthes directory ===');
  allFiles.forEach(f => console.log(f));
} catch (e) {
  console.error('Error walking directory:', e);
}
