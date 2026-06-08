const fs = require('fs');

const appContent = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\app.js', 'utf8');

// Find all matches for "theme" or "stylesheet" or "css"
const lines = appContent.split('\n');
console.log('=== app.js Theme References ===');
lines.forEach((line, idx) => {
  if (line.includes('theme') || line.includes('stylesheet') || line.includes('css')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
