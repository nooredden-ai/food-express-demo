const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\themes\\noorlabs-signature.css', 'utf8');
console.log('=== noorlabs-signature.css content ===');
console.log(content.substring(0, 1000));
