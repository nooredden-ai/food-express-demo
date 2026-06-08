const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\auth.js', 'utf8');
console.log('=== auth.js content ===');
console.log(content.substring(0, 1500));
