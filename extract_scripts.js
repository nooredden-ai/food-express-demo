const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\index.html', 'utf8');

const matches = content.match(/<script[^>]*>([\s\S]*?)<\/script>/g);
if (matches) {
  console.log('=== Inline scripts or external script tags ===');
  matches.forEach(m => console.log(m));
} else {
  console.log('No scripts found');
}
