const fs = require('fs');
const path = require('path');
const https = require('https');

const IMAGES = {
  products: {
    'burger-classic.jpg': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    'burger-double-cheese.jpg': 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
    'pizza-margherita.jpg': 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',
    'pizza-bbq-chicken.jpg': 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
    'shawarma-chicken.jpg': 'https://images.unsplash.com/photo-1662116765994-b6320aa1324c?w=600&q=80',
    'chicken-wrap.jpg': 'https://images.unsplash.com/photo-1626700051175-6518c4793f7f?w=600&q=80',
    'mixed-grill.jpg': 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    'french-fries.jpg': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80',
    'caesar-salad.jpg': 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&q=80',
    'chocolate-cake.jpg': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
    'fresh-juice.jpg': 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80',
    'soft-drink.jpg': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=80'
  },
  categories: {
    'category-burgers.jpg': 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&q=80',
    'category-pizza.jpg': 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=80',
    'category-sandwiches.jpg': 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=600&q=80',
    'category-grills.jpg': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    'category-desserts.jpg': 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80',
    'category-drinks.jpg': 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&q=80',
    'category-sides.jpg': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    'category-offers.jpg': 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=600&q=80'
  }
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    // Ensure parent dir exists
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // Handle redirect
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
  console.log('Starting image downloads...');
  
  // Download products
  for (const [name, url] of Object.entries(IMAGES.products)) {
    const dest = path.join(__dirname, 'images', 'products', name);
    try {
      await download(url, dest);
    } catch (err) {
      console.error(`✗ Error downloading product ${name}:`, err.message);
    }
  }
  
  // Download categories
  for (const [name, url] of Object.entries(IMAGES.categories)) {
    const dest = path.join(__dirname, 'images', 'categories', name);
    try {
      await download(url, dest);
    } catch (err) {
      console.error(`✗ Error downloading category ${name}:`, err.message);
    }
  }
  
  console.log('All image downloads processed!');
}

run();
