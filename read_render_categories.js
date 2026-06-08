const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js', 'utf8');
const lines = content.split('\n');
console.log('=== renderCategories source ===');
for (let i = 398; i < 435; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}
