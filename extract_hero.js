const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\index.html', 'utf8');

const lines = content.split('\n');
console.log('=== Lines containing hero or banner ===');
lines.forEach((line, idx) => {
  if (line.includes('hero') || line.includes('banner')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});

console.log('\n=== Lines 50 to 180 ===');
for (let i = 50; i < 180; i++) {
  if (lines[i]) console.log(`${i+1}: ${lines[i]}`);
}
