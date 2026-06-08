const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\auth.js', 'utf8');
console.log('=== auth.js end ===');
console.log(content.substring(1500));
