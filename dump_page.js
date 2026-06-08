const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  const data = await page.evaluate(() => {
    const categories = Array.from(document.querySelectorAll('#categories-container .category-card, #categories-container .category-item')).map(c => c.textContent.trim());
    const products = Array.from(document.querySelectorAll('#products-container .product-title, #products-container .product-name')).map(p => p.textContent.trim());
    const logoText = document.querySelector('.logo')?.textContent.trim();
    const heroTitle = document.querySelector('.hero-content h1')?.textContent.trim();
    const heroSub = document.querySelector('.hero-content p')?.textContent.trim();
    const heroCta = document.querySelector('.hero-cta')?.textContent.trim();
    const footerText = document.querySelector('.footer-col p')?.textContent.trim();
    const trustHighlights = Array.from(document.querySelectorAll('#feature-highlights .feature-title, #feature-highlights h3')).map(f => f.textContent.trim());
    
    return {
      title: document.title,
      logoText,
      heroTitle,
      heroSub,
      heroCta,
      categories,
      products,
      footerText,
      trustHighlights
    };
  });
  
  console.log('=== Storefront Dump ===');
  console.log('Document Title:', data.title);
  console.log('Logo/Header Text:', data.logoText);
  console.log('Hero Title:', data.heroTitle);
  console.log('Hero Subtitle:', data.heroSub);
  console.log('Hero CTA:', data.heroCta);
  console.log('Categories Found:', data.categories);
  console.log('Products Found:', data.products);
  console.log('Footer Description:', data.footerText);
  console.log('Trust Highlights:', data.trustHighlights);
  
  await browser.close();
})();
