import React, { useState } from "react";
import { Star, ShoppingCart, Zap, Percent } from "lucide-react";
import { Product } from "../data";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onQuickCheckout: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onViewDetails,
  onAddToCart,
  onQuickCheckout
}) => {
  const [isAdded, setIsAdded] = useState(false);

  const discountPercent = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const currentPrice = product.discountPrice || product.price;

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  const handleQuickClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickCheckout(product);
  };

  return (
    <div 
      onClick={() => onViewDetails(product)}
      className="group relative bg-[#1e293b] rounded-xl border border-slate-800 hover:border-cyan-500 shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer hover:-translate-y-1"
    >
      
      {/* Discount Badge on corner if exists */}
      {product.discountPrice && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 bg-rose-500 text-white rounded-lg text-xs font-bold shadow-md tracking-wider uppercase animate-pulse">
          <Percent size={12} />
          <span>-{discountPercent}% chegirma</span>
        </div>
      )}

      {/* Stock warning if very low */}
      {product.stock <= 10 && (
        <div className="absolute top-3 right-3 z-10 px-2 py-0.5 bg-amber-500 text-white font-extrabold text-[9px] rounded uppercase shadow-sm tracking-wide">
          Soni kam!
        </div>
      )}

      {/* Product visual area */}
      <div className="p-4 bg-slate-900/60 border-b border-slate-800/60 relative">
        <ProductImage productId={product.id} className="w-full h-40 object-contain transition-transform duration-300 group-hover:scale-105" />
      </div>

      {/* Info Block */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3.5">
        
        {/* Category & Ratings */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider">
            <span>{product.category}</span>
            <div className="flex items-center gap-0.5 text-amber-500">
              <Star size={10} fill="currentColor" />
              <span className="text-slate-350">{product.rating}</span>
            </div>
          </div>
          
          <h4 className="font-semibold text-slate-100 text-sm group-hover:text-cyan-400 transition-colors line-clamp-1">
            {product.name}
          </h4>
          
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Technical specs teaser */}
        <div className="flex flex-wrap gap-1">
          {product.specs.slice(0, 2).map((spec, i) => (
            <span key={i} className="text-[10px] bg-slate-900/80 text-slate-400 px-2 py-0.5 rounded-md font-medium border border-slate-800">
              {spec.label}: {spec.value}
            </span>
          ))}
        </div>

        {/* Pricing Block */}
        <div className="pt-2 border-t border-dashed border-slate-800 flex items-center justify-between">
          <div className="flex flex-col">
            {product.discountPrice && (
              <span className="text-slate-500 text-[10px] line-through">
                {product.price.toLocaleString()} so'm
              </span>
            )}
            <span className="text-base font-bold text-cyan-400">
              {currentPrice.toLocaleString()} so'm
            </span>
          </div>

          <div className="text-[10px] text-slate-500 font-medium">
            {product.stock > 0 ? "Omborda bor" : "Tugagan"}
          </div>
        </div>

        {/* Conveniently placed Buy / Cart buttons */}
        <div className="grid grid-cols-5 gap-2 pt-1">
          
          {/* Quick Add To Cart Icon */}
          <button
            onClick={handleAddClick}
            className={`col-span-1.5 h-9 rounded-lg flex items-center justify-center transition-all duration-150 border cursor-pointer active:scale-95 ${
              isAdded 
                ? "bg-cyan-500 border-cyan-500 text-white" 
                : "bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-350"
            }`}
            title="Savatga qo'shish"
          >
            <ShoppingCart size={15} />
          </button>

          {/* Quick BUY Now Button */}
          <button
            onClick={handleQuickClick}
            className="col-span-3.5 h-9 bg-slate-700 hover:bg-cyan-600 text-white text-xs font-bold rounded-lg transition-all duration-150 flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
          >
            <Zap size={12} fill="currentColor" />
            <span>Savatga qo'shish</span>
          </button>
          
        </div>

      </div>

    </div>
  );
};
