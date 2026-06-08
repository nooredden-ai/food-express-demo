const fs = require('fs');

const appContent = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js', 'utf8');
const fashionWords = [
  'VELORA', 'Velora', 'Fashion', 'Boutique', 'clothing', 'clothes', 'dress', 'dresses',
  'abaya', 'abayas', 'handbag', 'handbags', 'shoes', 'accessories',
  'أزياء', 'ملابس', 'فساتين', 'عبايات', 'حقائب', 'أحذية', 'بوتيك', 'وصل حديثاً'
];

console.log('=== Fashion References in app.js ===');
const lines = appContent.split('\n');
lines.forEach((line, idx) => {
  fashionWords.forEach(word => {
    if (line.includes(word)) {
      console.log(`Line ${idx + 1}: ${word} -> ${line.trim()}`);
    }
  });
});
