const fs = require('fs');
const path = require('path');
const https = require('https');

const IMAGES = {
  'shawarma-chicken.jpg': 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80',
  'chicken-wrap.jpg': 'https://images.unsplash.com/photo-1610614819513-58e34989848b?w=600&q=80'
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: HTTP ${res.statusCode}`));
        return;
      }
      
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✓ Downloaded: ${path.basename(dest)}`);
        resolve();
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function run() {
  for (const [name, url] of Object.entries(IMAGES)) {
    const dest = path.join(__dirname, 'images', 'products', name);
    try {
      await download(url, dest);
    } catch (err) {
      console.error(`✗ Error downloading ${name}:`, err.message);
    }
  }
}

run();
