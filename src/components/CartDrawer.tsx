import React, { useState } from "react";
import { X, Trash2, ShoppingBag, ArrowRight, User, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import { CartItem, Product, Order } from "../data";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onSubmitOrder: (orderData: { customerName: string; phone: string; address: string; telegram: string; notes: string }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onSubmitOrder
}) => {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [address, setAddress] = useState("");
  const [telegram, setTelegram] = useState("");
  const [notes, setNotes] = useState("");
  
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  if (!isOpen) return null;

  const totalOriginal = cartItems.reduce((acc, item) => {
    return acc + item.product.price * item.quantity;
  }, 0);

  const totalDiscounted = cartItems.reduce((acc, item) => {
    const price = item.product.discountPrice || item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const totalSavings = totalOriginal - totalDiscounted;

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith("+998")) {
      val = "+998 " + val.replace(/^\+?9?9?8? ?/, "");
    }
    setPhone(val);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};

    if (!customerName.trim()) {
      errors.customerName = "Iltimos, ismingizni kiriting";
    }
    if (phone.replace(/\s+/g, "").length < 13) {
      errors.phone = "Telefon raqamingiz to'liq emas (+998 XX XXX XX XX)";
    }
    if (!address.trim()) {
      errors.address = "Iltimos, yetkazib berish manzilini kiriting";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    onSubmitOrder({
      customerName,
      phone,
      address,
      telegram,
      notes
    });

    // Reset fields on success
    setCustomerName("");
    setPhone("+998 ");
    setAddress("");
    setTelegram("");
    setNotes("");
    setShowCheckoutForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      ></div>

      {/* Drawer content panel */}
      <div className="relative w-full max-w-md bg-[#1e293b] h-full shadow-2xl flex flex-col justify-between z-10 border-l border-slate-800 animate-in slide-in-from-right duration-250">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 rounded-lg">
              <ShoppingBag size={18} />
            </div>
            <h3 className="font-extrabold text-lg text-white font-sans">
              Sizning Savatingiz
            </h3>
            {cartItems.length > 0 && (
              <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-xs font-bold">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-80 text-center space-y-4">
              <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center text-slate-500">
                <ShoppingBag size={40} />
              </div>
              <div>
                <h4 className="font-bold text-white">Savatingiz hozircha bo'sh</h4>
                <p className="text-sm text-slate-400 mt-1 max-w-xs mx-auto">Sizga kerakli bo'lgan Arduino va ESP32 datchiklarini tanlab, savatga qo'shishingiz mumkin.</p>
              </div>
              <button 
                onClick={onClose}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-750 text-white font-bold rounded-lg text-sm transition-all cursor-pointer"
              >
                Xaridni boshlash
              </button>
            </div>
          ) : !showCheckoutForm ? (
            /* Part 1: List of items */
            <div className="space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Tanlangan mahsulotlar</h4>
              
              {cartItems.map((item) => {
                const price = item.product.discountPrice || item.product.price;
                return (
                  <div 
                    key={item.product.id}
                    className="flex gap-3 p-3 bg-slate-900/60 rounded-xl border border-slate-850 hover:border-cyan-500/50 transition-all group"
                  >
                    {/* Visual Miniature block */}
                    <div className="w-16 h-16 bg-slate-800 rounded-lg border border-slate-700 flex items-center justify-center p-1.5 shrink-0">
                      {/* Standard micro visual */}
                      <div className="w-full h-full bg-slate-900 rounded-md flex items-center justify-center text-slate-400 font-mono text-[9px] font-extrabold uppercase truncate px-0.5">
                        {item.product.id.split("-")[0]}
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <h5 className="font-bold text-sm text-slate-100 truncate group-hover:text-cyan-400 transition-colors">
                          {item.product.name}
                        </h5>
                        <p className="text-xs text-slate-400 mt-0.5 font-medium">
                          Soni: {item.quantity} × {price.toLocaleString()} so'm
                        </p>
                      </div>

                      {/* Quantity adjusting and trash */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-slate-800 rounded-lg overflow-hidden h-7 bg-slate-900">
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                            className="px-2 h-full text-slate-400 hover:bg-slate-800 font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="px-2.5 text-xs font-bold text-slate-200 min-w-6 text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.product.id, Math.min(item.product.stock, item.quantity + 1))}
                            className="px-2 h-full text-slate-400 hover:bg-slate-800 font-bold text-xs"
                          >
                            +
                          </button>
                        </div>

                        <button 
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1 hover:bg-rose-950/20 text-slate-500 hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                          title="Savatdan o'chirish"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Part 2: Quick Checkout Form */
            <form onSubmit={handleCheckoutSubmit} className="space-y-4 animate-in fade-in duration-200">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Yetkazib berish ma'lumotlari</h4>
                <button
                  type="button"
                  onClick={() => setShowCheckoutForm(false)}
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300"
                >
                  Savatingizni ko'rish
                </button>
              </div>

              {/* Customer Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Mijoz Ismi <span className="text-red-500">*</span></label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Masalan: Sardor Rahimov"
                    className={`w-full h-10 pl-9 pr-4 bg-slate-900 rounded-xl border text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 ${
                      formErrors.customerName 
                        ? "border-rose-500 focus:ring-rose-500/20" 
                        : "border-slate-800 focus:ring-cyan-500/30 focus:border-cyan-500"
                    }`}
                  />
                </div>
                {formErrors.customerName && (
                  <p className="text-[11px] text-rose-500 font-medium pl-1">{formErrors.customerName}</p>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Telefon raqam <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={phone}
                    onChange={handlePhoneChange}
                    placeholder="+998 XX XXX XX XX"
                    className={`w-full h-10 pl-9 pr-4 bg-slate-900 rounded-xl border text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 ${
                      formErrors.phone 
                        ? "border-rose-500 focus:ring-rose-500/20" 
                        : "border-slate-800 focus:ring-cyan-500/30 focus:border-cyan-500"
                    }`}
                  />
                </div>
                {formErrors.phone && (
                  <p className="text-[11px] text-rose-500 font-medium pl-1">{formErrors.phone}</p>
                )}
              </div>

              {/* Address */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Yetkazib berish manzili <span className="text-red-500">*</span></label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3 top-3.5 text-slate-500" />
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Masalan: Toshkent sh., Chilonzor tumani, Lutfiy ko'chasi, 24-uy"
                    className={`w-full pl-9 pr-4 py-2.5 bg-slate-900 rounded-xl border text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 ${
                      formErrors.address 
                        ? "border-rose-500 focus:ring-rose-500/20" 
                        : "border-slate-800 focus:ring-cyan-500/30 focus:border-cyan-500"
                    }`}
                  />
                </div>
                {formErrors.address && (
                  <p className="text-[11px] text-rose-500 font-medium pl-1">{formErrors.address}</p>
                )}
              </div>

              {/* Telegram Handle */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Telegram username <span className="text-slate-500 font-normal">(ixtiyoriy)</span></label>
                <div className="relative">
                  <Send size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={telegram}
                    onChange={(e) => setTelegram(e.target.value)}
                    placeholder="Masalan: sardor_ard"
                    className="w-full h-10 pl-9 pr-4 bg-slate-900 rounded-xl border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Order Notes */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Qo'shimcha izoh <span className="text-slate-500 font-normal">(ixtiyoriy)</span></label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Qo'ng'iroq qilib keling, darvoza oldida..."
                    className="w-full h-10 pl-9 pr-4 bg-slate-900 rounded-xl border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl text-xs text-slate-300 space-y-1 border border-slate-850">
                <p className="font-bold text-cyan-400">🚚 Buyurtma berish qoidalari:</p>
                <p>• Yetkazib berish butun O'zbekiston bo'ylab amalga oshiriladi (24 soat ichida).</p>
                <p>• To'lov mahsulot yetib kelganda naqd yoki karta orqali amalga oshiriladi.</p>
              </div>
            </form>
          )}

        </div>

        {/* Footer Panel */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-slate-800 bg-slate-900/60 space-y-4">
            
            {/* Calculation summary */}
            <div className="space-y-1.5 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Mahsulotlar jami:</span>
                <span className="font-medium text-white">{totalOriginal.toLocaleString()} so'm</span>
              </div>
              
              {totalSavings > 0 && (
                <div className="flex justify-between text-rose-400 font-semibold">
                  <span>Chegirma tejovi:</span>
                  <span>-{totalSavings.toLocaleString()} so'm</span>
                </div>
              )}

              <div className="flex justify-between text-xs text-slate-500">
                <span>Yetkazib berish (Tezkor):</span>
                <span className="text-cyan-400 font-semibold uppercase">Bepul</span>
              </div>

              <div className="border-t border-slate-800 pt-2 flex justify-between items-baseline">
                <span className="font-bold text-white text-base">Umumiy summa:</span>
                <span className="font-bold text-xl text-cyan-400">{totalDiscounted.toLocaleString()} so'm</span>
              </div>
            </div>

            {/* Check-out Main CTA */}
            {!showCheckoutForm ? (
              <button
                onClick={() => setShowCheckoutForm(true)}
                className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-600/15 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-98 text-base"
              >
                <span>Xarid qilishga o'tish</span>
                <ArrowRight size={18} />
              </button>
            ) : (
              <button
                onClick={handleCheckoutSubmit}
                className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-600/15 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-98 text-base"
              >
                <span>Buyurtmani tasdiqlash</span>
                <ArrowRight size={18} />
              </button>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
