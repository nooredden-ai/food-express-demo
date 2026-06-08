const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });
  
  const snapPath = 'C:\\Users\\ADMIN\\.gemini\\antigravity\\brain\\8ec2c0bd-9873-4f04-844b-8e34431a2cfa\\storefront_visual.png';
  await page.screenshot({ path: snapPath, fullPage: true });
  console.log('📸 Screenshot saved to ' + snapPath);
  await browser.close();
})();
