const fs = require('fs');
const path = require('path');

const root = 'C:\\Users\\ADMIN\\Desktop\\Clouthes';
const list = fs.readdirSync(root);
console.log('=== Root Directory Files ===');
list.forEach(f => {
  const fullPath = path.join(root, f);
  const stat = fs.statSync(fullPath);
  console.log(`${f} (${stat.isDirectory() ? 'dir' : 'file'})`);
});
