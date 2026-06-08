const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\themes\\noorlabs-signature.css', 'utf8');
const lines = content.split('\n');
console.log('=== noorlabs-signature.css variables ===');
for (let i = 10; i < 60; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}
