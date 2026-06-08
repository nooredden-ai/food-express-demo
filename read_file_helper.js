const fs = require('fs');
const filepath = process.argv[2];
if (fs.existsSync(filepath)) {
  console.log(fs.readFileSync(filepath, 'utf8'));
} else {
  console.log('File not found: ' + filepath);
}
