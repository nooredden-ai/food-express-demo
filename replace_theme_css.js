const fs = require('fs');

const filePath = 'C:\\Users\\ADMIN\\Desktop\\Clouthes\\themes\\noorlabs-signature.css';
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(/--primary:\s*#111111;/g, '--primary:         #E63946;');
content = content.replace(/--primary-light:\s*#fcfbf9;/g, '--primary-light:   #FFFDF8;');
content = content.replace(/--secondary:\s*#a3704c;/g, '--secondary:       #F4A261;');
content = content.replace(/--accent:\s*#a3704c;/g, '--accent:          #2A9D8F;');
content = content.replace(/--gold:\s*#c5a059;/g, '--gold:            #F4A261;');
content = content.replace(/--bg:\s*#faf9f6;/g, '--bg:              #FFFDF8;');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Saved noorlabs-signature.css updates.');
