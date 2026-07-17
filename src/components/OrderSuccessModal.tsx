import React, { useState } from "react";
import { CheckCircle2, ShoppingBag, X, Phone, Calendar, ArrowRight, ClipboardCopy, Check } from "lucide-react";
import { Order } from "../data";

interface OrderSuccessModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(order.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#1e293b] rounded-xl shadow-2xl overflow-hidden border border-slate-800 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Banner/Header */}
        <div className="bg-gradient-to-r from-cyan-950 to-slate-900 p-6 text-white text-center relative border-b border-slate-800">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
          
          <div className="mx-auto w-16 h-16 bg-cyan-500/10 border border-cyan-500/30 rounded-full flex items-center justify-center mb-3">
            <CheckCircle2 size={36} className="text-cyan-400" />
          </div>
          
          <h3 className="text-2xl font-bold font-sans tracking-tight">Buyurtmangiz qabul qilindi!</h3>
          <p className="text-slate-400 text-sm mt-1">Tez orada operatorimiz siz bilan bog'lanadi.</p>
        </div>

        {/* Order Details Body */}
        <div className="p-6 space-y-5">
          
          {/* Order ID & Time */}
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-900 rounded-lg text-xs font-mono text-slate-400 border border-slate-850">
            <div className="flex items-center gap-1.5">
              <span>ID:</span>
              <span className="font-semibold text-slate-200">{order.id}</span>
              <button 
                onClick={copyToClipboard}
                className="p-1 hover:bg-slate-800 rounded transition-colors text-slate-500 hover:text-cyan-400 cursor-pointer"
                title="ID nusxalash"
              >
                {copied ? <Check size={13} className="text-cyan-400" /> : <ClipboardCopy size={13} />}
              </button>
              {copied && <span className="text-[10px] text-cyan-400 font-sans">Nusxalandi!</span>}
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={13} />
              <span>{new Date(order.createdAt).toLocaleTimeString()} ({new Date(order.createdAt).toLocaleDateString()})</span>
            </div>
          </div>

          {/* Customer Info */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Yetkazib berish ma'lumotlari</h4>
            <div className="grid grid-cols-2 gap-4 text-sm bg-slate-900/60 p-4 rounded-xl border border-slate-800">
              <div>
                <p className="text-slate-400 text-xs">Mijoz ismi</p>
                <p className="font-semibold text-slate-200 mt-0.5">{order.customerName}</p>
              </div>
              <div>
                <p className="text-slate-400 text-xs">Telefon raqam</p>
                <p className="font-semibold text-slate-200 mt-0.5 flex items-center gap-1">
                  <Phone size={12} className="text-cyan-400" />
                  {order.phone}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-400 text-xs">Manzil</p>
                <p className="font-medium text-slate-300 mt-0.5">{order.address}</p>
              </div>
              {order.telegram && (
                <div className="col-span-2">
                  <p className="text-slate-400 text-xs">Telegram foydalanuvchi nomi</p>
                  <p className="font-semibold text-cyan-400 mt-0.5">@{order.telegram.replace("@", "")}</p>
                </div>
              )}
            </div>
          </div>

          {/* Items Purchased */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Buyurtma tarkibi</h4>
            <div className="max-h-36 overflow-y-auto pr-1 space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm border-b border-dashed border-slate-800 pb-2 last:border-0 last:pb-0">
                  <div className="flex-1 min-w-0 pr-4">
                    <p className="font-medium text-slate-200 truncate">{item.productName}</p>
                    <p className="text-slate-400 text-xs">{item.price.toLocaleString()} so'm × {item.quantity}</p>
                  </div>
                  <p className="font-bold text-cyan-400 text-right">{(item.price * item.quantity).toLocaleString()} so'm</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Total */}
          <div className="border-t border-slate-800 pt-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">To'lov turi: <span className="text-slate-200 font-semibold">Naqd / Karta (kelganda)</span></p>
              <p className="text-xs text-slate-400 font-medium mt-0.5">Yetkazib berish: <span className="text-cyan-400 font-semibold">Tezkor (bepul)</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Umumiy summa:</p>
              <p className="text-xl font-bold text-cyan-400">{order.totalPrice.toLocaleString()} so'm</p>
            </div>
          </div>

          {/* Telegram Info Box */}
          <div className="p-3 bg-slate-900 rounded-xl flex items-start gap-2.5 text-xs text-slate-350 border border-slate-800">
            <div className="p-1 bg-cyan-600/10 text-cyan-400 rounded-lg mt-0.5 border border-cyan-500/20">
              <ShoppingBag size={14} />
            </div>
            <div>
              <p className="font-bold text-white">Maslahat!</p>
              <p className="mt-0.5 text-slate-400">Telegram operatorimiz orqali tezkor javob olishingiz ham mumkin. Buyurtma ID-ni saqlab qo'ying.</p>
            </div>
          </div>

        </div>

        {/* Action Button */}
        <div className="bg-[#1e293b] border-t border-slate-800 px-6 py-4 flex gap-3">
          <button
            onClick={onClose}
            className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-center rounded-lg font-bold transition-all duration-150 flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-600/10 active:scale-[0.98] cursor-pointer"
          >
            <span>Xarid qilishda davom etish</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
};
