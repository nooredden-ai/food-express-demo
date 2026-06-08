const fs = require('fs');
const path = require('path');

const destRoot = 'C:\\Users\\ADMIN\\Desktop\\Clouthes';

const dirs = [
  'images/products',
  'images/categories',
  'images/branding'
];

dirs.forEach(d => {
  const dirPath = path.join(destRoot, d);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dirPath}`);
  }
});

function writeSVG(filePath, svgContent) {
  const fullPath = path.join(destRoot, filePath);
  fs.writeFileSync(fullPath, svgContent, 'utf8');
  console.log(`Saved SVG: ${filePath}`);
}

// Product SVGs
const products = {
  'food-burger': { emoji: '🍔', bg: '#FFE0B2' },
  'food-pizza': { emoji: '🍕', bg: '#FFCCBC' },
  'food-sandwich': { emoji: '🥪', bg: '#E0F2F1' },
  'food-grill': { emoji: '🍗', bg: '#FFCDD2' },
  'food-fries': { emoji: '🍟', bg: '#FFF9C4' },
  'food-dessert': { emoji: '🍰', bg: '#F8BBD0' },
  'food-drink': { emoji: '🥤', bg: '#D1C4E9' }
};

Object.entries(products).forEach(([name, data]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="16" fill="${data.bg}"/>
  <text x="50" y="65" font-size="50" text-anchor="middle">${data.emoji}</text>
</svg>`;
  writeSVG(`images/products/${name}.svg`, svg);
});

// Category SVGs
const categories = {
  'cat-burgers': { emoji: '🍔', bg: '#FFE0B2' },
  'cat-pizza': { emoji: '🍕', bg: '#FFCCBC' },
  'cat-sandwiches': { emoji: '🥪', bg: '#E0F2F1' },
  'cat-grills': { emoji: '🍗', bg: '#FFCDD2' },
  'cat-sides': { emoji: '🍟', bg: '#FFF9C4' },
  'cat-desserts': { emoji: '🍰', bg: '#F8BBD0' },
  'cat-drinks': { emoji: '🥤', bg: '#D1C4E9' },
  'cat-offers': { emoji: '🔥', bg: '#FFEBEE' }
};

Object.entries(categories).forEach(([name, data]) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <circle cx="50" cy="50" r="46" fill="${data.bg}"/>
  <text x="50" y="64" font-size="46" text-anchor="middle">${data.emoji}</text>
</svg>`;
  writeSVG(`images/categories/${name}.svg`, svg);
});

// Branding SVGs
// Logo
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <rect width="100" height="100" rx="24" fill="#E63946"/>
  <circle cx="50" cy="50" r="38" fill="#FFFFFF"/>
  <text x="50" y="66" font-size="48" text-anchor="middle">🍔</text>
</svg>`;
writeSVG('images/branding/foodexpress-logo.svg', logoSvg);

// Hero Banner
const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" width="100%" height="100%">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E63946"/>
      <stop offset="100%" stop-color="#F4A261"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="400" fill="url(#g)"/>
  <!-- Decorative background elements -->
  <circle cx="1050" cy="200" r="250" fill="#FFFFFF" opacity="0.08"/>
  <circle cx="150" cy="200" r="150" fill="#FFFFFF" opacity="0.05"/>
  <!-- Large text -->
  <text x="600" y="160" font-family="'Cairo', sans-serif" font-weight="900" font-size="75" fill="#ffffff" text-anchor="middle">Food Express | فود إكسبريس</text>
  <text x="600" y="240" font-family="'Cairo', sans-serif" font-weight="bold" font-size="34" fill="#FFE8D6" text-anchor="middle">وجبات طازجة، طلب سريع، وتوصيل لبابك</text>
  <!-- Decorative food icons floating -->
  <text x="250" y="320" font-size="48" opacity="0.8">🍕</text>
  <text x="950" y="100" font-size="48" opacity="0.8">🍔</text>
  <text x="850" y="320" font-size="48" opacity="0.8">🍟</text>
  <text x="350" y="100" font-size="48" opacity="0.8">🥤</text>
</svg>`;
writeSVG('images/branding/foodexpress-hero.svg', heroSvg);

console.log('All SVGs generated successfully.');
