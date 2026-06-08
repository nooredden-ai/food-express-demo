const fs = require('fs');
const path = require('path');

const srcRoot = 'C:\\Users\\ADMIN\\Desktop\\FOOOD';
const destRoot = 'C:\\Users\\ADMIN\\Desktop\\Clouthes';

const files = [
  'data/settings.json',
  'data/categories.json',
  'data/products.json'
];

files.forEach(f => {
  const src = path.join(srcRoot, f);
  const dest = path.join(destRoot, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, dest);
    console.log(`Copied ${f} to active server directory.`);
  } else {
    console.log(`Source file not found: ${src}`);
  }
});
