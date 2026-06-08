const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('C:\\Users\\ADMIN\\Desktop\\Clouthes\\index.html', 'utf8');

// Find head stylesheets
const headMatch = content.match(/<head>([\s\S]*?)<\/head>/);
if (headMatch) {
  console.log('=== Head Stylesheets ===');
  console.log(headMatch[1].match(/<link[^>]*>/g));
}

// Find header element
const headerMatch = content.match(/<header[^>]*>([\s\S]*?)<\/header>/);
if (headerMatch) {
  console.log('\n=== Header Element ===');
  console.log(headerMatch[0]);
}

// Find hero section
const heroMatch = content.match(/(<section[^>]*id="hero"[^>]*>[\s\S]*?<\/section>|<div[^>]*class="[^"]*hero[^"]*"[^>]*>[\s\S]*?<\/div>)/i);
if (heroMatch) {
  console.log('\n=== Hero Section ===');
  console.log(heroMatch[0]);
} else {
  // Let's print around ID/Class with "hero"
  console.log('\n=== Hero search ===');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (line.includes('hero') || line.includes('banner')) {
      console.log(`${idx + 1}: ${line.trim()}`);
    }
  });
}
