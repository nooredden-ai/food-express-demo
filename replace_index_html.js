const fs = require('fs');

const filePath = 'C:\\Users\\ADMIN\\Desktop\\Clouthes\\index.html';
let content = fs.readFileSync(filePath, 'utf8');

// Replace brand and wording
content = content.replace(/VELORA Fashion/g, 'Food Express');
content = content.replace(/بوتيك أزياء راقية/g, 'وجبات طازجة توصل لبابك');
content = content.replace(/أناقتكِ تستحق<br\/><em>الأفضل دائماً<\/em>/g, 'اطلب وجبتك المفضلة<br/><em>بسهولة وسرعة</em>');
content = content.replace(/اكتشفي تشكيلتنا الفاخرة من الفساتين والعبايات<br\/>والأحذية والحقائب الفاخرة/g, 'وجبات طازجة، طلب سريع، وتوصيل حار لبابك');
content = content.replace(/تسوقي الآن/g, 'اطلب الآن');
content = content.replace(/متابعة التسوق/g, 'العودة للقائمة');
content = content.replace(/تسوق الآن/g, 'اطلب الآن');
content = content.replace(/تسوقي الآن <i data-lucide="shopping-bag" style="width:18px;height:18px"><\/i>/g, 'اطلب الآن <i data-lucide="shopping-cart" style="width:18px;height:18px"></i>');
content = content.replace(/اختاري من أفضل التصاميم العالمية والمحلية الراقية/g, 'اختر من قائمتنا الشهية والمعدة بأفضل المكونات');
content = content.replace(/اكتشفي تشكيلتنا الفاخرة وابدئي التسوق/g, 'اكتشف قائمتنا وابدأ طلبك الآن');
content = content.replace(/متجرك · جميع الحقوق محفوظة/g, 'Food Express · جميع الحقوق محفوظة');
content = content.replace(/وجهتك الأولى للأزياء الراقية والملابس النسائية الفاخرة/g, 'وجهتك الأولى لأشهى الوجبات السريعة والطازجة الموصلة لبابك.');
content = content.replace(/تواصلي معنا/g, 'تواصل معنا');
content = content.replace(/<i data-lucide="gem" style="width:24px;height:24px;color:var\(--primary\)"><\/i>/g, '<i data-lucide="utensils" style="width:24px;height:24px;color:var(--primary)"></i>');
content = content.replace(/<i data-lucide="gem" style="width:18px;height:18px"><\/i> متجرك/g, '<i data-lucide="utensils" style="width:18px;height:18px"></i> Food Express');
content = content.replace(/<i data-lucide="sparkles" style="width:14px;height:14px"><\/i> وصل جديد هذا الأسبوع/g, '<i data-lucide="utensils" style="width:14px;height:14px"></i> أشهى المأكولات الطازجة');
content = content.replace(/<i data-lucide="folder-heart"/g, '<i data-lucide="utensils"');

fs.writeFileSync(filePath, content, 'utf8');
console.log('Saved index.html updates.');
