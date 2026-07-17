import React from "react";
import { Search, ShoppingCart, ShieldAlert, Cpu, Sparkles, Percent, Tag, SlidersHorizontal, Sun, Moon } from "lucide-react";
import { CATEGORIES } from "../data";

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategorySelect: (category: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  showDiscountsOnly: boolean;
  onToggleDiscounts: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  cartCount,
  onOpenCart,
  onOpenAdmin,
  showDiscountsOnly,
  onToggleDiscounts
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#1e293b] border-b border-slate-800 shadow-xl backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
                <Cpu size={22} className="animate-pulse" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white font-sans flex items-center gap-1.5">
                  <span>ARDU-MARKET</span>
                  <span className="text-cyan-400 text-[10px] font-bold px-1.5 py-0.5 bg-slate-900/50 rounded uppercase border border-slate-800">Shop</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-medium">Arduino, ESP32 va sensorlar do'koni</p>
              </div>
            </div>

            {/* Micro Controls for mobile */}
            <div className="flex md:hidden items-center gap-2">
              {/* Admin Panel button */}
              <button 
                onClick={onOpenAdmin}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-355 rounded-xl border border-slate-700 transition-all"
                title="Admin-Panel"
              >
                <ShieldAlert size={18} />
              </button>

              {/* Shopping Cart button */}
              <button 
                onClick={onOpenCart}
                className="relative p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-[10px] font-black flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search Input bar and primary Discount Button */}
          <div className="flex-1 max-w-xl flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-slate-400" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Arduino, ESP32 yoki datchiklar qidirish..."
                className="w-full h-10 pl-9 pr-10 bg-slate-900 border border-slate-700 rounded-full text-sm text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all shadow-inner"
              />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange("")}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200 text-xs font-bold"
                >
                  X
                </button>
              )}
            </div>

            {/* Special Sale toggle button requested explicitly */}
            <button
              onClick={onToggleDiscounts}
              className={`h-10 px-4 rounded-full font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm active:scale-95 ${
                showDiscountsOnly
                  ? "bg-rose-600 text-white shadow-rose-600/10 hover:bg-rose-700"
                  : "bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-700/60"
              }`}
            >
              <Percent size={14} />
              <span>Chegirmalar!</span>
            </button>
          </div>

          {/* Action buttons Desktop */}
          <div className="hidden md:flex items-center gap-3">
            {/* Operator Admin panel Button */}
            <button
              onClick={onOpenAdmin}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              title="Mijoz buyurtmalari simulyatorini ochish"
            >
              <ShieldAlert size={14} className="text-cyan-400" />
              <span>Buyurtmalar Simulyatori</span>
            </button>

            {/* Shopping Cart button */}
            <button
              onClick={onOpenCart}
              className="relative px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer active:translate-y-0"
            >
              <ShoppingCart size={15} />
              <span>Savat</span>
              {cartCount > 0 ? (
                <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-[10px] font-black">
                  {cartCount}
                </span>
              ) : (
                <span className="text-[10px] opacity-80">(0)</span>
              )}
            </button>
          </div>

        </div>

        {/* Category scroll list */}
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 scrollbar-none border-t border-slate-800">
          <div className="p-1 text-slate-500 shrink-0">
            <SlidersHorizontal size={13} />
          </div>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                onCategorySelect(category);
                if (showDiscountsOnly) onToggleDiscounts(); // switch off discounts filter to browse category
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                selectedCategory === category && !showDiscountsOnly
                  ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20 font-bold"
                  : "bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
