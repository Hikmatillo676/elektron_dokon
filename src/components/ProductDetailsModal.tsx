import React, { useState } from "react";
import { X, ShoppingCart, Check, ShieldCheck, Truck, RefreshCw, Zap, Star } from "lucide-react";
import { Product } from "../data";
import { ProductImage } from "./ProductImage";

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onQuickCheckout: (product: Product) => void;
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onQuickCheckout
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const currentPrice = product.discountPrice || product.price;

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#1e293b] rounded-xl shadow-2xl overflow-hidden border border-slate-800 my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-900 hover:bg-slate-800 rounded-full border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Visual representation */}
          <div className="md:col-span-5 bg-slate-900/40 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
            <div>
              <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold border border-slate-700">
                {product.category}
              </span>
              
              <div className="mt-6 flex justify-center">
                <ProductImage productId={product.id} className="w-full h-56 max-w-xs drop-shadow-xl" />
              </div>
            </div>

            {/* Micro Badges for trust */}
            <div className="mt-8 grid grid-cols-3 gap-2 text-center text-[10px] text-slate-400 font-medium">
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-850 flex flex-col items-center gap-1">
                <ShieldCheck className="text-cyan-400" size={16} />
                <span>100% Sifatli</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-850 flex flex-col items-center gap-1">
                <Truck className="text-cyan-400" size={16} />
                <span>Tezkor Yetkazish</span>
              </div>
              <div className="p-2 bg-slate-900 rounded-lg border border-slate-850 flex flex-col items-center gap-1">
                <RefreshCw className="text-cyan-400" size={16} />
                <span>Kafolat</span>
              </div>
            </div>
          </div>

          {/* Right Column: Details & Checkout Options */}
          <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-6">
            
            {/* Title & Rating */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-500 text-sm">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                  ))}
                </div>
                <span className="font-bold text-slate-300">{product.rating}</span>
                <span className="text-slate-500">({product.reviewsCount} baholash)</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-sans tracking-tight">
                {product.name}
              </h2>
              
              {/* Stock Status */}
              <div className="flex items-center gap-2 text-xs">
                {product.stock > 10 ? (
                  <span className="px-2.5 py-1 bg-cyan-950/40 text-cyan-400 rounded-lg font-semibold border border-cyan-800/20">
                    Omborda bor ({product.stock} dona)
                  </span>
                ) : (
                  <span className="px-2.5 py-1 bg-amber-950/40 text-amber-400 rounded-lg font-semibold border border-amber-800/20 animate-pulse">
                    Soni kam qoldi ({product.stock} dona)
                  </span>
                )}
              </div>
            </div>

            {/* Descriptions */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Mahsulot tavsifi</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {product.fullDescription}
              </p>
            </div>

            {/* Specifications Grid */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Texnik xususiyatlari</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {product.specs.map((spec, idx) => (
                  <div key={idx} className="flex justify-between p-2 bg-slate-900/60 rounded-lg border border-slate-850">
                    <span className="text-slate-400 truncate pr-2" title={spec.label}>{spec.label}</span>
                    <span className="font-semibold text-slate-300 text-right truncate" title={spec.value}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing block */}
            <div className="bg-slate-900 p-4 rounded-xl flex items-center justify-between border border-slate-800">
              <div>
                <p className="text-xs text-slate-400 font-medium">Narxi:</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-bold text-cyan-400">
                    {currentPrice.toLocaleString()} so'm
                  </span>
                  {product.discountPrice && (
                    <span className="text-sm text-slate-500 line-through">
                      {product.price.toLocaleString()} so'm
                    </span>
                  )}
                </div>
              </div>

              {product.discountPrice && (
                <div className="px-3 py-1.5 bg-rose-500 text-white font-bold text-xs rounded-lg shadow-sm">
                  Chegirma: -{discountPercent}%
                </div>
              )}
            </div>

            {/* Action Buttons (Extremely convenient placement) */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                
                {/* Quantity Controls */}
                <div className="flex items-center border border-slate-800 rounded-lg overflow-hidden h-12 bg-slate-900">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="px-3.5 h-full text-slate-400 hover:bg-slate-800 font-bold transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-bold text-slate-200 min-w-10 text-center">
                    {quantity}
                  </span>
                  <button 
                    onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                    className="px-3.5 h-full text-slate-400 hover:bg-slate-800 font-bold transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add To Cart Button */}
                <button
                  onClick={handleAddToCartClick}
                  className={`flex-1 h-12 rounded-lg font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md active:scale-98 ${
                    isAdded 
                      ? "bg-cyan-500 text-white" 
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check size={16} />
                      <span>Savatga qo'shildi</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} />
                      <span>Savatga qo'shish</span>
                    </>
                  )}
                </button>
              </div>

              {/* 1-Click Purchase button (Tezkor xarid) - requested to be very conveniently placed */}
              <button
                onClick={() => onQuickCheckout(product)}
                className="w-full h-12 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-cyan-600/10 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-98 text-base tracking-wide"
              >
                <Zap size={18} fill="currentColor" />
                <span>Tezkor xarid (1-Bosqichda)</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
