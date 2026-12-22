// بيانات منيو صيرة: عدّل هنا فقط (الأصناف والأسعار الحالية تجريبية)
window.SEERA = {
  handle: '@seera.iq',
  instagram: 'https://www.instagram.com/seera.iq/',
  phone: '9647874354761',
  phoneText: '0787 435 4761',
  map: 'https://maps.app.goo.gl/jPxmNUkp8x86CRA9A',
  sample: true, // خلّيها false من تنزل الأسعار الحقيقية
  extras: [
    ['إسبريسو إضافي', 'Extra espresso', '', '', 1000],
    ['كريمة مخفوقة', 'Whipped cream', '', '', 1000],
    ['نكهتك المفضلة', 'Your flavour', 'فانيلا - كراميل - بندق', 'Vanilla - Caramel - Hazelnut', 1000],
    ['نوع الحليب', 'Milk choice', 'جوز الهند - شوفان - لوز', 'Coconut - Oat - Almond', 1000]
  ],
  // كل صنف: [عربي، إنكليزي، صورة أو '' إذا ما عنده، {الحجم: السعر}]
  cats: [
    { id: 'hot', ar: 'مشروبات ساخنة', en: 'Hot drinks', items: [
      ['إسبريسو', 'Espresso', 'p-espresso', { S: 2500 }],
      ['تيراميسو لاتيه', 'Tiramisu latte', 'p-tiramisu', { M: 5000, L: 6000 }],
      ['لاتيه بالبسكويت', 'Biscuit latte', 'p-biscuit', { M: 5000, L: 6000 }],
      ['لاتيه', 'Latte', '', { S: 3500, M: 4000, L: 5000 }],
      ['كابتشينو', 'Cappuccino', '', { S: 3500, M: 4000, L: 5000 }],
      ['فلات وايت', 'Flat white', '', { S: 3500 }]
    ]},
    { id: 'cold', ar: 'مشروبات باردة', en: 'Cold drinks', items: [
      ['آيس لاتيه', 'Iced latte', 'p-coffee', { M: 4500 }],
      ['آيس كراميل', 'Iced caramel', '', { M: 5000 }],
      ['آيس موكا', 'Iced mocha', '', { M: 5000 }]
    ]},
    { id: 'shake', ar: 'ميلك شيك', en: 'Milkshakes', items: [
      ['شوكولاتة', 'Chocolate', '', { M: 5000 }],
      ['أوريو', 'Oreo', '', { M: 5000 }],
      ['مانجو', 'Mango', '', { M: 5000 }],
      ['فستق', 'Pistachio', '', { M: 5500 }]
    ]},
    { id: 'mojito', ar: 'موهيتو', en: 'Mojitos', items: [
      ['بلو موهيتو', 'Blue mojito', '', { M: 4000 }],
      ['موهيتو خوخ', 'Peach mojito', '', { M: 4000 }]
    ]},
    { id: 'cake', ar: 'كيك', en: 'Cakes', items: [
      ['ميني كيك مشكّل', 'Mini cake selection', 'p-cakes', { '': 4000 }],
      ['كيك الفستق', 'Pistachio cake', '', { '': 4000 }],
      ['كيك اللوز', 'Almond cake', '', { '': 4000 }]
    ]},
    { id: 'bakery', ar: 'معجنات', en: 'Bakery', items: [
      ['كرواسون سادة', 'Plain croissant', '', { '': 2500 }],
      ['كرواسون جبن', 'Cheese croissant', '', { '': 3000 }]
    ]}
  ],
  hours: [['السبت - الخميس', 'Saturday - Thursday', '8:00 صباحاً - 12:00 ليلاً', '8 AM - 12 AM'], ['الجمعة', 'Friday', '4:00 مساءً - 1:00 ليلاً', '4 PM - 1 AM']]
};
