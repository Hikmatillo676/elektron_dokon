export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  fullDescription: string;
  price: number; // in UZS (so'm)
  discountPrice?: number; // discounted price in UZS
  rating: number;
  reviewsCount: number;
  stock: number;
  iconName: string; // for custom visual rendering or lucide icon lookup
  colorTheme: string; // Tailwind class combinations for elegant card styling
  specs: { label: string; value: string }[];
}

export const CATEGORIES = [
  "Barchasi",
  "Mikrokontrollerlar",
  "Datchiklar",
  "Drayverlar & Relelar",
  "Displeylar",
  "Aksessuarlar & Motorlar"
];

export const PRODUCTS: Product[] = [
  {
    id: "esp32-wroom",
    name: "ESP32 NodeMCU Wi-Fi + Bluetooth",
    category: "Mikrokontrollerlar",
    description: "Kuchli va simsiz aloqaga ega mikrokontroller. Aqlli uy va IoT loyihalari uchun ideal tanlov.",
    fullDescription: "ESP32 - bu o'rnatilgan Wi-Fi va dual-mode Bluetooth (klassik va BLE) chipli kam quvvatli mikrokontroller. U 240 MHz chastotada ishlovchi ikki yadroli Xtensa LX6 mikrokontrolleri bilan jihozlangan. Aqlli uy, robototexnika va Internet buyumlari (IoT) loyihalarida keng qo'llaniladi.",
    price: 65000,
    discountPrice: 49000, // 25% discount
    rating: 4.9,
    reviewsCount: 42,
    stock: 25,
    iconName: "Cpu",
    colorTheme: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-blue-600",
    specs: [
      { label: "Protsessor", value: "Dual-core 32-bit LX6" },
      { label: "Wi-Fi", value: "802.11 b/g/n (80.211 Mbps gacha)" },
      { label: "Bluetooth", value: "v4.2 BR/EDR va BLE" },
      { label: "Tezkor xotira (RAM)", value: "520 KB SRAM" },
      { label: "Flash xotira", value: "4 MB" }
    ]
  },
  {
    id: "arduino-uno-r3",
    name: "Arduino Uno R3 (CH340)",
    category: "Mikrokontrollerlar",
    description: "Boshlovchilar va professionallar uchun eng mashhur va ishonchli elektronika platformasi.",
    fullDescription: "Arduino Uno R3 - ATmega328P mikrokontrolleriga asoslangan oson boshqariladigan ochiq kodli plata. U 14 ta raqamli kirish/chiqish pinlariga (shundan 6 tasi PWM chiqish sifatida foydalanish mumkin), 6 ta analog kirishga va 16 MHz chastotali kvars rezonatoriga ega.",
    price: 55000,
    rating: 4.8,
    reviewsCount: 118,
    stock: 50,
    iconName: "Cpu",
    colorTheme: "from-emerald-500/10 to-teal-500/10 border-emerald-500/20 text-emerald-600",
    specs: [
      { label: "Mikrokontroller", value: "ATmega328P" },
      { label: "Ishchi kuchlanish", value: "5V" },
      { label: "Raqamli pinlar", value: "14 (6 tasi PWM)" },
      { label: "Analog pinlar", value: "6" },
      { label: "Chastota", value: "16 MHz" }
    ]
  },
  {
    id: "hc-sr04",
    name: "HC-SR04 ultratovushli masofa datchigi",
    category: "Datchiklar",
    description: "2 sm dan 400 sm gacha bo'lgan masofani aniq o'lchaydigan datchik. Robotlar uchun ajoyib ko'z.",
    fullDescription: "HC-SR04 ultratovushli datchigi tovush to'lqinlari yordamida ob'ektlargacha bo'lgan masofani kontaktsiz o'lchaydi. U juda yuqori aniqlikka va barqaror ishlashga ega bo'lib, o'rnatilishi va dasturlanishi juda oson.",
    price: 18000,
    discountPrice: 12000, // 33% discount
    rating: 4.7,
    reviewsCount: 35,
    stock: 12,
    iconName: "Radio",
    colorTheme: "from-sky-500/10 to-cyan-500/10 border-sky-500/20 text-sky-600",
    specs: [
      { label: "O'lchash masofasi", value: "2 sm - 400 sm" },
      { label: "O'lchash burchagi", value: "15 daraja" },
      { label: "Ishchi kuchlanish", value: "5V DC" },
      { label: "Ishchi oqim", value: "15 mA" }
    ]
  },
  {
    id: "dht22",
    name: "DHT22 harorat va namlik datchigi",
    category: "Datchiklar",
    description: "Yuqori aniqlikdagi raqamli harorat va nisbiy namlik datchigi. Smart-uy loyihalari uchun.",
    fullDescription: "DHT22 (AM2302) datchigi atrofdagi havo harorati va namligini yuqori aniqlikda va raqamli signal shaklida uzatadi. U arzon DHT11 datchigiga qaraganda ancha aniqroq va kengroq o'lchov diapazoniga ega.",
    price: 38000,
    rating: 4.9,
    reviewsCount: 29,
    stock: 18,
    iconName: "Thermometer",
    colorTheme: "from-amber-500/10 to-orange-500/10 border-amber-500/20 text-amber-600",
    specs: [
      { label: "Namlik diapazoni", value: "0% - 100% (±2% aniqlik)" },
      { label: "Harorat diapazoni", value: "-40 dan 80°C gacha (±0.5°C)" },
      { label: "Ishchi kuchlanish", value: "3.3V - 6V" },
      { label: "Signal turi", value: "Raqamli (1-Wire)" }
    ]
  },
  {
    id: "arduino-nano",
    name: "Arduino Nano V3 (ATmega328P)",
    category: "Mikrokontrollerlar",
    description: "O'lchamlari kichik, lekin funksionalligi Uno bilan bir xil bo'lgan ixcham plata.",
    fullDescription: "Arduino Nano - bu Mini-B USB kabeli orqali ishlaydigan ixcham, to'liq va maket platalariga (breadboard) oson o'rnatiladigan plata. U Uno kabi ATmega328P mikrokontrollerida ishlaydi, ammo o'lchamlari ancha kichik.",
    price: 45000,
    discountPrice: 35000, // 22% discount
    rating: 4.8,
    reviewsCount: 56,
    stock: 40,
    iconName: "Cpu",
    colorTheme: "from-indigo-500/10 to-purple-500/10 border-indigo-500/20 text-indigo-600",
    specs: [
      { label: "Mikrokontroller", value: "ATmega328P" },
      { label: "Ishchi kuchlanish", value: "5V" },
      { label: "Raqamli pinlar", value: "14 (6 tasi PWM)" },
      { label: "Analog pinlar", value: "8" },
      { label: "Interfeys", value: "Mini-USB" }
    ]
  },
  {
    id: "sg90-servo",
    name: "SG90 Micro Servo Motor 9g",
    category: "Aksessuarlar & Motorlar",
    description: "180 darajaga buriluvchi yengil va mustahkam mikro servo motor. Robot qo'llar va g'ildiraklar uchun.",
    fullDescription: "TowerPro SG90 - bu eng ko'p tarqalgan mikro servo motor. U o'zining kichik hajmi va yengilligi bilan ajralib turadi. Robot texnikasida, turli xil mexanizmlarni ochish/yopish va modellashtirish ishlarida qo'llaniladi.",
    price: 18000,
    rating: 4.6,
    reviewsCount: 74,
    stock: 60,
    iconName: "Zap",
    colorTheme: "from-rose-500/10 to-pink-500/10 border-rose-500/20 text-rose-600",
    specs: [
      { label: "Aylanish burchagi", value: "180 daraja" },
      { label: "Kuch momenti (Torque)", value: "1.8 kg/sm (4.8V da)" },
      { label: "Tezlik", value: "0.1 soniya / 60 daraja" },
      { label: "Ishchi kuchlanish", value: "4.8V" },
      { label: "Vazni", value: "9 gramm" }
    ]
  },
  {
    id: "oled-096-i2c",
    name: "OLED displey 0.96\" I2C (Ko'k-Sariq)",
    category: "Displeylar",
    description: "Ma'lumotlar, grafiklar va matnlarni chiroyli ko'rsatish uchun kam quvvatli yorqin displey.",
    fullDescription: "0.96 dyuymli OLED displey 128x64 piksellar ruxsatiga ega. U I2C interfeysi orqali ishlaydi, bu esa mikrokontrollerdan atigi 2 ta pin talab qilinishini anglatadi. Orqa yoritgichga muhtoj emas, har bir piksel o'zi nur taratadi.",
    price: 32000,
    discountPrice: 26000, // 18% discount
    rating: 4.9,
    reviewsCount: 51,
    stock: 15,
    iconName: "Tv",
    colorTheme: "from-blue-500/10 to-cyan-500/10 border-blue-500/20 text-blue-600",
    specs: [
      { label: "Ekran o'lchami", value: "0.96 dyuym" },
      { label: "Ruxsat (Resolution)", value: "128 x 64 piksel" },
      { label: "Drayver chipi", value: "SSD1306" },
      { label: "Interfeys", value: "I2C (SDA, SCL)" },
      { label: "Ranglar", value: "Yuqori qismi sariq, pastki qismi ko'k" }
    ]
  },
  {
    id: "relay-5v-1ch",
    name: "Rele moduli 1-Kanalli 5V",
    category: "Drayverlar & Relelar",
    description: "Mikrokontroller yordamida yuqori kuchlanishli (220V) chiroqlar yoki qurilmalarni yoqish/o'chirish moduli.",
    fullDescription: "5V kuchlanishli 1 kanalli rele moduli mikrokontrollerdan keladigan kichik signal yordamida yuqori kuchlanish (250V AC gacha yoki 30V DC gacha) va yuqori oqimli zanjirlarni boshqarishga imkon beradi. Svetodiodli indikatorlar bilan jihozlangan.",
    price: 15000,
    rating: 4.7,
    reviewsCount: 22,
    stock: 35,
    iconName: "Activity",
    colorTheme: "from-violet-500/10 to-fuchsia-500/10 border-violet-500/20 text-violet-600",
    specs: [
      { label: "Boshqaruv kuchlanishi", value: "5V DC" },
      { label: "Maksimal yuklama", value: "10A 250VAC / 10A 30VDC" },
      { label: "Kanallar soni", value: "1" },
      { label: "Ulanish turi", value: "NC (odatda yopiq) / NO (odatda ochiq)" }
    ]
  },
  {
    id: "l298n-driver",
    name: "L298N ikki kanalli motor drayveri",
    category: "Drayverlar & Relelar",
    description: "Ikkita doimiy tok (DC) motorini yoki bitta qadamli (stepper) motorni tezligini va yo'nalishini boshqarish.",
    fullDescription: "L298N motor drayveri robot g'ildiraklarini boshqarishda eng ko'p ishlatiladigan moduldir. U har bir kanal uchun 2 Ampergacha tok bera oladi va motorlarning aylanish yo'nalishi va tezligini (PWM yordamida) aniq boshqaradi.",
    price: 35000,
    discountPrice: 28000, // 20% discount
    rating: 4.6,
    reviewsCount: 39,
    stock: 8,
    iconName: "Sliders",
    colorTheme: "from-amber-500/10 to-yellow-500/10 border-amber-500/20 text-amber-700",
    specs: [
      { label: "Drayver chipi", value: "L298N dual H-bridge" },
      { label: "Motor kuchlanishi", value: "5V - 35V DC" },
      { label: "Maksimal oqim", value: "Kanaliga 2A" },
      { label: "Maksimal quvvat", value: "25W" }
    ]
  },
  {
    id: "breadboard-830",
    name: "Sifatsiz ulanishlarsiz Breadboard (830 nuqta)",
    category: "Aksessuarlar & Motorlar",
    description: "Kavsharlashsiz sxemalar yig'ish uchun katta tajriba platasi va simlar to'plami.",
    fullDescription: "Breadboard 830 - bu kavsharlash (payka) talab qilmaydigan, komponentlarni shunchaki suqib ishlatiladigan maket platasi. Unda quvvat liniyalari alohida ajratilgan va qulay o'rnatish uchun harf va raqamlar bilan belgilangan.",
    price: 25000,
    rating: 4.8,
    reviewsCount: 81,
    stock: 45,
    iconName: "Grid",
    colorTheme: "from-gray-500/10 to-slate-500/10 border-gray-500/20 text-gray-700",
    specs: [
      { label: "Nuqtalar soni", value: "830 nuqta" },
      { label: "O'lchami", value: "16.5 x 5.5 sm" },
      { label: "Mosligi", value: "Barcha standart pin va simlarga" },
      { label: "Material", value: "ABS plastik, nikel-bronza kontaktlar" }
    ]
  },
  {
    id: "dht11",
    name: "DHT11 harorat va namlik datchigi",
    category: "Datchiklar",
    description: "Arzon va oddiy datchik, boshlang'ich loyihalar va ob-havo stansiyalarini o'rganish uchun.",
    fullDescription: "DHT11 - harorat va namlik ko'rsatkichlarini o'lchovchi eng ommabop datchiklardan biri. U analog datchiklarga qaraganda barqarorroq va ma'lumotlarni raqamli 1-Wire signal ko'rinishida uzatadi.",
    price: 15000,
    discountPrice: 10000, // 33% discount
    rating: 4.5,
    reviewsCount: 61,
    stock: 30,
    iconName: "Thermometer",
    colorTheme: "from-orange-500/10 to-yellow-500/10 border-orange-500/20 text-orange-600",
    specs: [
      { label: "Namlik diapazoni", value: "20% - 90% (±5% aniqlik)" },
      { label: "Harorat diapazoni", value: "0 dan 50°C gacha (±2°C)" },
      { label: "Ishchi kuchlanish", value: "3V - 5.5V" },
      { label: "Javob vaqti", value: "1 soniya" }
    ]
  },
  {
    id: "soil-moisture",
    name: "Tuproq namligi datchigi",
    category: "Datchiklar",
    description: "Tuproqdagi suv miqdorini aniqlaydi. Avtomatik sug'orish tizimi yaratish uchun eng kerakli datchik.",
    fullDescription: "Tuproq namligini o'lchash datchigi analog va raqamli chiqishlarga ega. Tuproq qurib qolganda datchik qarshiligi oshadi, bu esa avtomatik sug'orish pompasini yoqish uchun signal bo'lib xizmat qiladi.",
    price: 14000,
    rating: 4.7,
    reviewsCount: 19,
    stock: 22,
    iconName: "Sprout", // Customized dynamic rendering
    colorTheme: "from-emerald-500/10 to-green-500/10 border-emerald-500/20 text-emerald-700",
    specs: [
      { label: "Ishchi kuchlanish", value: "3.3V - 5V" },
      { label: "Chiqish turi", value: "Analog va Raqamli (DO)" },
      { label: "Komparator chipi", value: "LM393 datchik barqarorligi uchun" },
      { label: "Datchik o'lchami", value: "6.0 x 3.0 sm" }
    ]
  }
];

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
  status: "Kutilmoqda" | "Tasdiqlandi" | "Yetkazilmoqda" | "Yetkazildi";
  createdAt: string;
  notes?: string;
  telegram?: string;
}
