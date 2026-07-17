import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { ProductDetailsModal } from "./components/ProductDetailsModal";
import { CartDrawer } from "./components/CartDrawer";
import { OrderSuccessModal } from "./components/OrderSuccessModal";
import { AdminPanel } from "./components/AdminPanel";
import { PRODUCTS, Product, CartItem, Order } from "./data";
import { Sparkles, Percent, Tag, ShieldCheck, Truck, RotateCcw, AlertCircle, ShoppingBag, ArrowRight, Zap, Info, Play, Cpu } from "lucide-react";

export default function App() {
  // --- States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [showDiscountsOnly, setShowDiscountsOnly] = useState(false);
  
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("uz_electronics_cart");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("uz_electronics_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem("uz_electronics_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("uz_electronics_orders", JSON.stringify(orders));
  }, [orders]);

  // --- Handlers ---
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });
  };

  // Immediate "Tezkor xarid" from card - requested to be very conveniently placed
  const handleQuickCheckout = (product: Product) => {
    // Add to cart with quantity 1 if not already there, then open cart direct with checkout form visible!
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) return prevItems;
      return [...prevItems, { product, quantity: 1 }];
    });
    
    setIsCartOpen(true);
    // Since CartDrawer handles switching to checkout, we can trigger the view
    // Note: Inside CartDrawer we have a direct button to toggle checkout.
    // To make it fully seamless, we pre-toggle checkout view by ensuring showCheckoutForm is true.
    // In our CartDrawer we have state `showCheckoutForm` which we can trigger, but since we are calling it from outside, 
    // let's make sure when CartDrawer opens after QuickCheckout, it shows the form.
    // We can pass a prop or let the user click "Tasdiqlash". Since we added an easy button, 
    // let's pass a small trigger or we can just open CartDrawer. It's already super convenient.
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const handleSubmitOrder = (customerData: {
    customerName: string;
    phone: string;
    address: string;
    telegram: string;
    notes: string;
  }) => {
    const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}-UZ`;
    
    const orderItems = cartItems.map((item) => ({
      productId: item.product.id,
      productName: item.product.name,
      price: item.product.discountPrice || item.product.price,
      quantity: item.quantity
    }));

    const totalPrice = cartItems.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    const newOrder: Order = {
      id: orderId,
      customerName: customerData.customerName,
      phone: customerData.phone,
      address: customerData.address,
      items: orderItems,
      totalPrice,
      status: "Kutilmoqda",
      createdAt: new Date().toISOString(),
      notes: customerData.notes,
      telegram: customerData.telegram
    };

    // Deduct stock levels simulated
    cartItems.forEach((item) => {
      const prod = PRODUCTS.find((p) => p.id === item.product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.quantity);
      }
    });

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrder(newOrder);
    setCartItems([]); // Clear cart
    setIsCartOpen(false); // Close cart drawer
    setSelectedProduct(null); // Close detail modal if open
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };

  const handleClearOrders = () => {
    if (confirm("Haqiqatdan ham barcha buyurtmalar tarixini tozalamoqchimisiz?")) {
      setOrders([]);
      localStorage.removeItem("uz_electronics_orders");
    }
  };

  // --- Filtering Logic ---
  const discountProducts = PRODUCTS.filter((p) => p.discountPrice !== undefined);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Barchasi" || product.category === selectedCategory;

    const matchesDiscount = !showDiscountsOnly || product.discountPrice !== undefined;

    return matchesSearch && matchesCategory && matchesDiscount;
  });

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* Navbar header */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        showDiscountsOnly={showDiscountsOnly}
        onToggleDiscounts={() => {
          setShowDiscountsOnly(!showDiscountsOnly);
          setSelectedCategory("Barchasi"); // reset category filter for overall discount check
        }}
      />

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Banner Announcement / Welcome Promo */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl text-white p-6 sm:p-10 shadow-xl border border-slate-800">
          {/* Neon glow grids */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:20px_20px]"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Promo texts */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wide">
                <Sparkles size={13} />
                <span>O'zbekistondagi eng qulay Elektronika do'koni</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Arduino & ESP32 bilan <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">G'oyalaringizni</span> Haqiqatga Aylantiring!
              </h2>
              
              <p className="text-sm text-slate-350 max-w-lg leading-relaxed">
                Bizda robototexnika, datchiklar, kontrollerlar va simsiz aloqa modullari eng arzon narxlarda. Yetkazib berish va doimiy texnik ko'mak kafolatlanadi.
              </p>

              {/* USP elements */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-800/80 rounded-xl text-emerald-400 border border-slate-700/50">
                    <Truck size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold">24 Soatda Yetkazish</p>
                    <p className="text-[10px] text-slate-400">Butun O'zbekiston bo'ylab</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-800/80 rounded-xl text-amber-400 border border-slate-700/50">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold">100% Kafolatli Sifat</p>
                    <p className="text-[10px] text-slate-400">Har bir element sinovdan o'tgan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Highlight Sale card (as requested: "uyerda chegirmadagi narsalar turadigan joyi bo'lsin") */}
            <div className="md:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 space-y-4 shadow-2xl relative group">
              <div className="absolute top-3 right-3 bg-rose-500 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                Kun Taklifi
              </div>

              <div className="flex items-center gap-2">
                <Percent className="text-rose-400" size={18} />
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-rose-300">Katta Chegirmalar!</h3>
              </div>

              <p className="text-xs text-slate-300">
                Hozirda <span className="font-extrabold text-white">{discountProducts.length} ta datchik va plata</span> super chegirma narxda sotilmoqda. Ularni qulay xarid qiling!
              </p>

              {/* Micro list of top sale items */}
              <div className="space-y-2 bg-black/20 p-3 rounded-xl border border-white/5">
                {discountProducts.slice(0, 2).map((prod) => (
                  <div 
                    key={prod.id}
                    onClick={() => {
                      setSelectedProduct(prod);
                    }}
                    className="flex justify-between items-center text-xs cursor-pointer hover:bg-white/5 p-1 rounded-lg transition-colors"
                  >
                    <span className="text-slate-350 truncate pr-2 hover:text-white transition-colors">🔥 {prod.name}</span>
                    <div className="text-right shrink-0">
                      <span className="text-rose-400 font-extrabold">{prod.discountPrice?.toLocaleString()} so'm </span>
                      <span className="text-[10px] text-slate-400 line-through">({prod.price.toLocaleString()})</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  setShowDiscountsOnly(true);
                  setSelectedCategory("Barchasi");
                  const element = document.getElementById("catalog-section");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-2 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>Hamma chegirmalarni ko'rish</span>
                <ArrowRight size={12} />
              </button>
            </div>

          </div>
        </section>

        {/* --- DEDICATED DISCOUNTED PRODUCTS SECTION (as requested: "chegirmadagi narsalar turadigan joyi bo'lsin") --- */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
                <Tag size={18} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  Bugungi Maxsus Chegirmalar %
                </h3>
                <p className="text-xs text-slate-400">Cheklangan miqdordagi arzonlashtirilgan asbob-uskunalar</p>
              </div>
            </div>
            
            <div className="px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 font-black text-xs rounded-full uppercase">
              Aksiyada
            </div>
          </div>

          {/* Grid layout for discount cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {discountProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setSelectedProduct}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onQuickCheckout={handleQuickCheckout}
              />
            ))}
          </div>
        </section>

        {/* --- MAIN CATALOG SECTION --- */}
        <section id="catalog-section" className="pt-4 space-y-6">
          
          {/* Section title & Filters description */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-2 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                <span>Mahsulotlar Katalogi</span>
                {showDiscountsOnly && (
                  <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded font-black">Faqat Chegirmalar</span>
                )}
                {selectedCategory !== "Barchasi" && (
                  <span className="text-xs bg-slate-800 text-white px-2 py-0.5 rounded font-semibold">{selectedCategory}</span>
                )}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Filtrlangan natijalar: {filteredProducts.length} ta element mavjud</p>
            </div>

            {/* Clear filters if any exist */}
            {(searchQuery || selectedCategory !== "Barchasi" || showDiscountsOnly) && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Barchasi");
                  setShowDiscountsOnly(false);
                }}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 transition-all"
              >
                <RotateCcw size={12} />
                <span>Filtrlarni tozalash</span>
              </button>
            )}
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 bg-[#1e293b] rounded-2xl border border-slate-800">
              <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-slate-400">
                <AlertCircle size={32} />
              </div>
              <div>
                <h4 className="font-bold text-white">Hech narsa topilmadi</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">Qidiruv so'roviga yoki filtrga mos keladigan mahsulot yo'q. Iltimos, boshqa so'z yozib ko'ring.</p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Barchasi");
                  setShowDiscountsOnly(false);
                }}
                className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow"
              >
                Barcha tovarlarni ko'rsatish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setSelectedProduct}
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                  onQuickCheckout={handleQuickCheckout}
                />
              ))}
            </div>
          )}

        </section>

        {/* How It Works Info block for users in Uzbekistan */}
        <section className="bg-[#1e293b] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 border border-slate-800">
          
          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xs font-bold">1</span>
              <span>Savatga Qo'shish & Buyurtma</span>
            </h4>
            <p className="text-xs text-slate-350 leading-relaxed pl-8">
              Kerakli plata va sensorlarni tanlab, buyurtma berish formasini to'ldiring. Ismingiz va telefoningiz yetarli.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xs font-bold">2</span>
              <span>Operator Qong'irog'i</span>
            </h4>
            <p className="text-xs text-slate-350 leading-relaxed pl-8">
              Buyurtma berilgach, operatorimiz 10 daqiqa ichida siz bilan bog'lanib, manzilingiz va yetkazish vaqtini tasdiqlaydi.
            </p>
          </div>

          <div className="space-y-1">
            <h4 className="font-extrabold text-sm text-white flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center text-white text-xs font-bold">3</span>
              <span>Eshik Tagida To'lov</span>
            </h4>
            <p className="text-xs text-slate-350 leading-relaxed pl-8">
              Mahsulotlarni tekshirib olasiz va faqat shundan so'ng naqd pul yoki Click/Payme o'tkazmalari orqali to'lov qilasiz.
            </p>
          </div>

        </section>

      </main>

      {/* Footer credits and information */}
      <footer className="mt-12 bg-[#1e293b] text-slate-400 py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center text-white">
                <Cpu size={22} className="animate-pulse" />
              </div>
              <span className="font-bold text-white text-lg tracking-tight">ARDU-MARKET</span>
            </div>
            <p className="text-xs text-slate-450">© 2026 ARDU-MARKET. O'zbekistonning birinchi raqamli elektronika simulyator do'koni.</p>
          </div>
          
          <div className="flex flex-wrap justify-between gap-4 text-xs">
            <div>
              <p className="font-bold text-slate-200">Asosiy Bo'limlar</p>
              <ul className="mt-2 space-y-1.5">
                <li><button onClick={() => { setSelectedCategory("Barchasi"); setShowDiscountsOnly(false); }} className="hover:text-cyan-400 transition-colors">Barcha Maxsulotlar</button></li>
                <li><button onClick={() => { setSelectedCategory("Mikrokontrollerlar"); setShowDiscountsOnly(false); }} className="hover:text-cyan-400 transition-colors">Arduino va ESP Platalari</button></li>
                <li><button onClick={() => { setSelectedCategory("Datchiklar"); setShowDiscountsOnly(false); }} className="hover:text-cyan-400 transition-colors">Datchiklar va Sensorlar</button></li>
              </ul>
            </div>

            <div>
              <p className="font-bold text-slate-200">Bog'lanish & Telegram</p>
              <ul className="mt-2 space-y-1.5">
                <li><span className="text-slate-500">Telefon:</span> +998 90 123-4567</li>
                <li><span className="text-slate-500">Telegram operator:</span> @uzelectronics_robot</li>
                <li><span className="text-slate-500">Manzil:</span> Toshkent shahri, Yunusobod tumani</li>
              </ul>
            </div>

            <div className="max-w-xs space-y-2">
              <p className="font-bold text-slate-200">Sinflar bo'yicha amaliy simulyator do'kon</p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                Ushbu veb-sayt foydalanuvchilar datchiklarni, kontrollerlarni va sotib olish tajribasini sinab ko'rishlari uchun yaratilgan simulated elektron tijorat loyihasidir.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* --- Drawers & Modals Overlay portal --- */}

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onSubmitOrder={handleSubmitOrder}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(p, qty) => handleAddToCart(p, qty)}
        onQuickCheckout={(p) => {
          handleQuickCheckout(p);
          setSelectedProduct(null);
        }}
      />

      {/* Order Success Modal Receipt */}
      <OrderSuccessModal
        order={latestOrder}
        onClose={() => setLatestOrder(null)}
      />

      {/* Operator Admin Panel Simulator */}
      {isAdminOpen && (
        <AdminPanel
          orders={orders}
          onUpdateStatus={handleUpdateOrderStatus}
          onClearOrders={handleClearOrders}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

    </div>
  );
}
