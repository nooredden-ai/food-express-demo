const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({headless: true, args: ['--no-sandbox'], executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe'});
  const page = await browser.newPage();
  page.on('pageerror', err => { console.error('Page error:', err); });
  const base = 'http://localhost:3000';
  const artifactsDir = path.resolve('artifacts');
  if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, {recursive: true});
  }
  const log = [];
  function addLog(msg){log.push({time:new Date().toISOString(),msg}); console.log(msg); }

  // Helper to take screenshot
  async function snap(name){
    const file = path.join(artifactsDir, `${name}.png`);
    await page.screenshot({path:file, fullPage:true});
    addLog(`Screenshot saved: ${file}`);
  }

  // Simulate login by setting sessionStorage directly
  await page.goto(`${base}/login.html`, {waitUntil:'load', timeout: 120000});
  await page.evaluate(() => {
    const session = {id:1, username:'admin', name:'Admin', email:'admin@example.com', role:'super_admin', storeId:''};
    sessionStorage.setItem('louloSession', JSON.stringify(session));
  });
  addLog('Session set for admin');
  await snap('session_set');

  // Go to admin panel
  await page.goto(`${base}/admin.html`, {waitUntil:'networkidle0', timeout: 120000});
  await page.waitForSelector('#nav-products', {timeout: 60000});
  addLog('Admin panel loaded');
  await snap('admin_loaded');
  await page.click('#nav-products');
  await page.waitForSelector('.action-add_products', {timeout: 120000});

  // 1. Create product
  await page.click('.action-add_products');
  await page.waitForSelector('#product-modal');
  await page.type('#product-name','اختبار فود إكسبريس');
  await page.type('#product-price','123');
  await page.select('#product-category','burgers');
  await page.click('#save-product-btn');
  await page.waitForTimeout(1000);
  addLog('Product created');
  await snap('product_created');

  // Verify in list
  const created = await page.evaluate(()=>{
    const rows = Array.from(document.querySelectorAll('#product-list .product-row'));
    return rows.some(r=>r.textContent.includes('منتج اختبار VELORA'));
  });
  addLog('Create verification: '+created);

  // 2. Edit product – change price to 150
  // Open edit (first matching row)
  const editBtn = await page.$x("//tr[contains(.,'اختبار فود إكسبريس')]//button[.//i[@data-lucide='edit']]");
  if(editBtn[0]) await editBtn[0].click();
  await page.waitForSelector('#product-modal');
  const priceInput = await page.$('#product-price');
  await priceInput.click({clickCount:3});
  await priceInput.type('150');
  await page.click('#save-product-btn');
  await page.waitForTimeout(1000);
  addLog('Product price edited');
  await snap('product_edited');

  // Verify price updated
  const priceOk = await page.evaluate(()=>{
    const row = Array.from(document.querySelectorAll('#product-list .product-row')).find(r=>r.textContent.includes('منتج اختبار VELORA'));
    return row && row.textContent.includes('150');
  });
  addLog('Edit verification: '+priceOk);

  // 3. Delete product
  const delBtn = await page.$x("//tr[contains(.,'اختبار فود إكسبريس')]//button[.//i[@data-lucide='trash-2']]");
  if(delBtn[0]) await delBtn[0].click();
  await page.waitForSelector('#confirm-delete-modal');
  await page.click('#confirm-delete-btn');
  await page.waitForTimeout(1000);
  addLog('Product deleted');
  await snap('product_deleted');

  const existsAfterDel = await page.evaluate(()=>{
    return Array.from(document.querySelectorAll('#product-list .product-row')).some(r=>r.textContent.includes('اختبار فود إكسبريس'));
  });
  addLog('Delete verification: '+!existsAfterDel);

  // Write log file
  fs.writeFileSync(path.join(artifactsDir,'admin_test_report.json'), JSON.stringify(log, null, 2));
  await browser.close();
})();
