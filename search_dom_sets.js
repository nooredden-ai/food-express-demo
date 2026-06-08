const fs = require('fs');

const appContent = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js', 'utf8');

const lines = appContent.split('\n');
console.log('=== app.js DOM Sets ===');
lines.forEach((line, idx) => {
  if (line.includes('store-name') || line.includes('storeName') || line.includes('subtitle') || line.includes('logoImage') || line.includes('bannerImage') || line.includes('branding')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
