const fs = require('fs');
const path = require('path');

const folders = ['arabic-store', 'Clouthes', 'FOOD', 'FOOOD', 'My Store'];
folders.forEach(f => {
  const p = path.join('C:\\Users\\ADMIN\\Desktop', f, 'data', 'categories.json');
  if (fs.existsSync(p)) {
    try {
      const content = fs.readFileSync(p, 'utf8');
      console.log(`--- ${f} ---`);
      console.log(content.substring(0, 200));
    } catch(e) {
      console.log(`Error reading ${f}: ${e.message}`);
    }
  } else {
    console.log(`Path not found: ${p}`);
  }
});
