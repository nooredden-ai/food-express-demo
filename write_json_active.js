const fs = require('fs');
const path = require('path');

const dataDir = 'C:\\Users\\ADMIN\\Desktop\\Clouthes\\data';

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 1. settings.json
const settings = [
  {
    "id": "food-express",
    "name": "Food Express",
    "subtitle": "وجبات طازجة توصل لبابك",
    "description": "مرحبًا بكم في Food Express، منصة طلب الطعام السريعة واللذيذة. نقدم مجموعة متنوعة من الأطباق الشهية، من البرجر إلى السندويشات، والبيتزا، مع خدمة توصيل سريعة وآمنة.",
    "seoDescription": "تسوق أطيب الوجبات من Food Express. برجر، بيتزا، ساندويتش، مشاوي، سلطات، حلويات ومشروبات مع توصيل سريع.",
    "logoImage": "/images/branding/foodexpress-logo.svg",
    "bannerImage": "/images/branding/foodexpress-hero.svg",
    "branding": {
      "logo": "/images/branding/foodexpress-logo.svg",
      "favicon": "/images/branding/foodexpress-logo.svg",
      "heroBanners": ["/images/branding/foodexpress-hero.svg"],
      "promoBanners": []
    },
    "promoOffer": {
      "active": false
    },
    "aboutText": "فود إكسبريس هو متجر لتقديم أشهى الوجبات السريعة مع جودة عالية وخدمة توصيل سريعة وآمنة.",
    "privacyText": "نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية.",
    "termsText": "باستخدامك لهذا المتجر فإنك توافق على شروط الخدمة وتوصيل الطلبات.",
    "textColor": "#1a1a1a",
    "subTextColor": "#767676",
    "featureHighlights": [
      {
        "title": "وجبات طازجة",
        "text": "محضرة يومياً بأعلى معايير الجودة"
      },
      {
        "title": "توصيل سريع",
        "text": "توصيل حار وسريع خلال دقائق معدودة"
      },
      {
        "title": "دفع آمن",
        "text": "طرق دفع آمنة ومتنوعة نقداً أو بالبطاقة"
      },
      {
        "title": "دعم واتساب",
        "text": "خدمة عملاء على مدار الساعة لمتابعة طلبك"
      }
    ],
    "paymentGateways": {
      "cod": true,
      "visa": true,
      "gateway": "stripe",
      "publicKey": "",
      "secretKey": ""
    },
    "primaryColor": "#E63946",
    "secondaryColor": "#F4A261",
    "country": "PS",
    "currency": "ILS",
    "currencySymbol": "₪",
    "heroTitle": "اطلب وجبتك المفضلة بسهولة",
    "heroHighlight": "",
    "heroText": "وجبات طازجة، طلب سريع، وتوصيل لبابك.",
    "theme": "noorlabs-signature",
    "promoText": "",
    "phone": "920-000-0000",
    "email": "hello@foodexpress.com",
    "whatsapp": "9200000000",
    "address": "الرياض، المملكة العربية السعودية"
  }
];

// 2. categories.json
const categories = [
  { "id": "burgers", "name": "برجر", "emoji": "🍔", "image": "/images/categories/cat-burgers.svg" },
  { "id": "pizza", "name": "بيتزا", "emoji": "🍕", "image": "/images/categories/cat-pizza.svg" },
  { "id": "sandwiches", "name": "ساندويتشات", "emoji": "🥪", "image": "/images/categories/cat-sandwiches.svg" },
  { "id": "grills", "name": "مشويات", "emoji": "🍗", "image": "/images/categories/cat-grills.svg" },
  { "id": "sides", "name": "مقبلات", "emoji": "🍟", "image": "/images/categories/cat-sides.svg" },
  { "id": "desserts", "name": "حلويات", "emoji": "🍰", "image": "/images/categories/cat-desserts.svg" },
  { "id": "drinks", "name": "مشروبات", "emoji": "🥤", "image": "/images/categories/cat-drinks.svg" },
  { "id": "offers", "name": "عروض", "emoji": "🔥", "image": "/images/categories/cat-offers.svg" }
];

// 3. products.json
const products = [
  {
    "id": 1,
    "name": "🍔 كلاسيك برجر",
    "category": "burgers",
    "emoji": "🍔",
    "bg": "#FFE0B2",
    "price": 25,
    "oldPrice": null,
    "rating": 4.7,
    "reviews": 120,
    "badge": "جديد",
    "active": true,
    "stock": 80,
    "description": "برجر لحم عصير مع جبنة شيدر وخس وطماطم طازجة.",
    "images": [],
    "image": "/images/products/food-burger.svg"
  },
  {
    "id": 2,
    "name": "🍔 دبل تشيز برجر",
    "category": "burgers",
    "emoji": "🍔",
    "bg": "#FFE0B2",
    "price": 30,
    "oldPrice": null,
    "rating": 4.8,
    "reviews": 95,
    "badge": "",
    "active": true,
    "stock": 70,
    "description": "برجر لحم مع جبنتين شيدر وخس وطماطم.",
    "images": [],
    "image": "/images/products/food-burger.svg"
  },
  {
    "id": 3,
    "name": "🍕 بيتزا مارجريتا",
    "category": "pizza",
    "emoji": "🍕",
    "bg": "#FFCCBC",
    "price": 40,
    "oldPrice": 45,
    "rating": 4.8,
    "reviews": 95,
    "badge": "تخفيض",
    "active": true,
    "stock": 50,
    "description": "بيتزا مارجريتا إيطالية مع صلصة الطماطم الطازجة وجبنة الموزاريلا.",
    "images": [],
    "image": "/images/products/food-pizza.svg"
  },
  {
    "id": 4,
    "name": "🍕 بيتزا باربكيو تشكن",
    "category": "pizza",
    "emoji": "🍕",
    "bg": "#FFCCBC",
    "price": 45,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 85,
    "badge": "جديد",
    "active": true,
    "stock": 60,
    "description": "بيتزا صلصة باربكيو مع لحم مشوي وجبنة.",
    "images": [],
    "image": "/images/products/food-pizza.svg"
  },
  {
    "id": 5,
    "name": "🥪 شاورما دجاج",
    "category": "sandwiches",
    "emoji": "🥪",
    "bg": "#E0F2F1",
    "price": 35,
    "oldPrice": null,
    "rating": 4.6,
    "reviews": 78,
    "badge": "",
    "active": true,
    "stock": 70,
    "description": "شاورما دجاج طازجة مع صلصة الطحينة وخضروات.",
    "images": [],
    "image": "/images/products/food-sandwich.svg"
  },
  {
    "id": 6,
    "name": "🥪 تشكن راب",
    "category": "sandwiches",
    "emoji": "🥪",
    "bg": "#E0F2F1",
    "price": 34,
    "oldPrice": null,
    "rating": 4.5,
    "reviews": 65,
    "badge": "",
    "active": true,
    "stock": 65,
    "description": "راب دجاج مشوي مع صلصة الزبادي وخضروات.",
    "images": [],
    "image": "/images/products/food-sandwich.svg"
  },
  {
    "id": 7,
    "name": "🍗 مشاوي مشكلة",
    "category": "grills",
    "emoji": "🍗",
    "bg": "#FFCDD2",
    "price": 50,
    "oldPrice": null,
    "rating": 4.9,
    "reviews": 110,
    "badge": "",
    "active": true,
    "stock": 55,
    "description": "مزيج مشاوي لحم ودجاج مع توابل مميزة.",
    "images": [],
    "image": "/images/products/food-grill.svg"
  },
  {
    "id": 8,
    "name": "🍟 بطاطا مقلية",
    "category": "sides",
    "emoji": "🍟",
    "bg": "#FFF9C4",
    "price": 20,
    "oldPrice": null,
    "rating": 4.5,
    "reviews": 140,
    "badge": "جديد",
    "active": true,
    "stock": 100,
    "description": "بطاطس مقلية مقرمشة مع صوص المايونيز أو الكاتشب.",
    "images": [],
    "image": "/images/products/food-fries.svg"
  },
  {
    "id": 9,
    "name": "🥗 سلطة سيزر",
    "category": "sides",
    "emoji": "🥗",
    "bg": "#FFF9C4",
    "price": 22,
    "oldPrice": null,
    "rating": 4.4,
    "reviews": 65,
    "badge": "",
    "active": true,
    "stock": 45,
    "description": "سلطة سيزر مع صوص خاص، خضار طازجة، وتقطيعات جبن.",
    "images": [],
    "image": "/images/products/food-fries.svg"
  },
  {
    "id": 10,
    "name": "🍰 كيك شوكولاتة",
    "category": "desserts",
    "emoji": "🍰",
    "bg": "#F8BBD0",
    "price": 28,
    "oldPrice": null,
    "rating": 4.8,
    "reviews": 85,
    "badge": "",
    "active": true,
    "stock": 30,
    "description": "كيك شوكولاتة ناعم مع طبقة فواكه موسمية.",
    "images": [],
    "image": "/images/products/food-dessert.svg"
  },
  {
    "id": 11,
    "name": "🧃 عصير طبيعي",
    "category": "drinks",
    "emoji": "🧃",
    "bg": "#D1C4E9",
    "price": 12,
    "oldPrice": null,
    "rating": 4.7,
    "reviews": 70,
    "badge": "",
    "active": true,
    "stock": 150,
    "description": "عصير فواكه طبيعي بدون إضافات.",
    "images": [],
    "image": "/images/products/food-drink.svg"
  },
  {
    "id": 12,
    "name": "🥤 مشروب غازي",
    "category": "drinks",
    "emoji": "🥤",
    "bg": "#D1C4E9",
    "price": 8,
    "oldPrice": null,
    "rating": 4.3,
    "reviews": 40,
    "badge": "",
    "active": true,
    "stock": 200,
    "description": "مشروب غازي بنكهات مختلفة.",
    "images": [],
    "image": "/images/products/food-drink.svg"
  }
];

fs.writeFileSync(path.join(dataDir, 'settings.json'), JSON.stringify(settings, null, 2), 'utf8');
console.log('Saved settings.json');

fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2), 'utf8');
console.log('Saved categories.json');

fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2), 'utf8');
console.log('Saved products.json');
