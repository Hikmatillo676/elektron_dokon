import React, { useState } from "react";
import { Order, Product } from "../data";
import { Check, X, ShieldAlert, TrendingUp, DollarSign, ShoppingBag, Truck, Calendar, Clock, RotateCcw } from "lucide-react";

interface AdminPanelProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: Order["status"]) => void;
  onClearOrders: () => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  orders,
  onUpdateStatus,
  onClearOrders,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<"orders" | "analytics">("orders");

  // Analytics helper calculations
  const totalSales = orders.reduce((sum, order) => sum + (order.status !== "Kutilmoqda" ? order.totalPrice : 0), 0);
  const pendingSales = orders.reduce((sum, order) => sum + (order.status === "Kutilmoqda" ? order.totalPrice : 0), 0);
  const ordersCount = orders.length;
  const completedCount = orders.filter(o => o.status === "Yetkazildi").length;
  const pendingCount = orders.filter(o => o.status === "Kutilmoqda").length;

  const popularProductsMap: { [name: string]: number } = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      popularProductsMap[item.productName] = (popularProductsMap[item.productName] || 0) + item.quantity;
    });
  });

  const popularProducts = Object.entries(popularProductsMap)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#1e293b] rounded-xl shadow-2xl overflow-hidden border border-slate-800 my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-900 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Panel Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-6 text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-600/20 border border-cyan-500/30 rounded-lg text-cyan-400">
              <ShieldAlert size={22} />
            </div>
            <div>
              <h3 className="text-xl font-bold font-sans tracking-tight">Simulyator Operator Admin-Paneli</h3>
              <p className="text-xs text-slate-400 mt-0.5">Xarid qilingan barcha simulated buyurtmalar va do'kon statistikasi.</p>
            </div>
          </div>

          {/* Navigation Tab */}
          <div className="flex gap-4 mt-6 border-b border-slate-800 pb-0">
            <button
              onClick={() => setActiveTab("orders")}
              className={`pb-3 font-bold text-sm border-b-2 transition-all cursor-pointer ${
                activeTab === "orders" ? "border-cyan-500 text-cyan-400" : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              Simulated Buyurtmalar ({orders.length})
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              className={`pb-3 font-bold text-sm border-b-2 transition-all cursor-pointer ${
                activeTab === "analytics" ? "border-cyan-500 text-cyan-400" : "border-transparent text-slate-400 hover:text-white"
              }`}
            >
              Tahlillar & Statistika
            </button>
          </div>
        </div>

        {/* Panel Body */}
        <div className="p-6 h-[480px] overflow-y-auto bg-slate-900/20">
          
          {activeTab === "orders" ? (
            /* Orders Section */
            orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-slate-500">
                  <ShoppingBag size={32} />
                </div>
                <div>
                  <h4 className="font-bold text-white">Hozircha buyurtmalar yo'q</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Do'kondan mahsulot tanlang, savat orqali yoki "Tezkor xarid" tugmasi orqali simulated buyurtma yarating. Ular shu yerda paydo bo'ladi!
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-800">
                  <span className="text-xs text-slate-400 font-medium">Jami {orders.length} ta simulated buyurtma ro'yxatga olingan.</span>
                  <button
                    onClick={onClearOrders}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/25 text-rose-400 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Hamma buyurtmalarni tozalash</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {orders.map((order) => (
                    <div 
                      key={order.id}
                      className="bg-slate-900/60 rounded-xl p-4 border border-slate-850 shadow-sm hover:border-slate-800 transition-all space-y-4"
                    >
                      {/* Top status bar */}
                      <div className="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold bg-slate-800 px-2 py-0.5 rounded text-slate-350">ID: {order.id.slice(0, 8)}...</span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Clock size={12} />
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </span>
                        </div>

                        {/* Order status badge */}
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-400">Holat:</span>
                          <select
                            value={order.status}
                            onChange={(e) => onUpdateStatus(order.id, e.target.value as Order["status"])}
                            className={`text-xs font-bold rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 border cursor-pointer ${
                              order.status === "Kutilmoqda" 
                                ? "bg-amber-950/40 text-amber-400 border-amber-900/40" 
                                : order.status === "Tasdiqlandi"
                                ? "bg-blue-950/40 text-blue-450 border-blue-900/40"
                                : order.status === "Yetkazilmoqda"
                                ? "bg-cyan-950/40 text-cyan-450 border-cyan-900/40"
                                : "bg-emerald-950/40 text-emerald-450 border-emerald-900/40"
                            }`}
                          >
                            <option value="Kutilmoqda">Kutilmoqda ⏳</option>
                            <option value="Tasdiqlandi">Tasdiqlandi ✅</option>
                            <option value="Yetkazilmoqda">Yetkazilmoqda 🚚</option>
                            <option value="Yetkazildi">Yetkazildi 🎉</option>
                          </select>
                        </div>
                      </div>

                      {/* Content grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        {/* Customer detail */}
                        <div className="space-y-1.5 p-3 bg-slate-900 rounded-lg border border-slate-850">
                          <p className="font-bold uppercase tracking-wider text-slate-500 text-[9px]">Mijoz ma'lumotlari</p>
                          <p className="text-slate-100 font-semibold text-sm">{order.customerName}</p>
                          <p className="text-slate-300"><span className="text-slate-500">Tel:</span> {order.phone}</p>
                          <p className="text-slate-300"><span className="text-slate-500">Manzil:</span> {order.address}</p>
                          {order.telegram && (
                            <p className="text-cyan-400 font-semibold"><span className="text-slate-500 font-normal">TG:</span> @{order.telegram.replace("@", "")}</p>
                          )}
                          {order.notes && (
                            <p className="text-slate-400 italic mt-1 bg-slate-950 p-1.5 rounded border border-slate-850"><span className="font-semibold text-slate-300">Izoh:</span> "{order.notes}"</p>
                          )}
                        </div>

                        {/* Items Purchased details */}
                        <div className="space-y-1.5 p-3 bg-slate-900 rounded-lg border border-slate-850 flex flex-col justify-between">
                          <div>
                            <p className="font-bold uppercase tracking-wider text-slate-500 text-[9px]">Xarid qilingan tovarlar</p>
                            <div className="mt-1.5 max-h-24 overflow-y-auto space-y-1 pr-1">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center border-b border-slate-850 pb-1 last:border-0 last:pb-0">
                                  <span className="text-slate-200 truncate max-w-[180px] font-medium">{item.productName}</span>
                                  <span className="text-slate-450">{item.quantity} × {item.price.toLocaleString()} so'm</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="border-t border-slate-850 pt-2 flex justify-between items-baseline mt-2">
                            <span className="font-bold text-slate-400">Jami narx:</span>
                            <span className="font-bold text-sm text-cyan-400">{order.totalPrice.toLocaleString()} so'm</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            )
          ) : (
            /* Analytics Tab */
            <div className="space-y-6">
              {/* Top highlights row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Total Revenue */}
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 shadow-sm flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg animate-pulse">
                    <DollarSign size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Tasdiqlangan Savdo</p>
                    <p className="text-lg font-bold text-cyan-400">{totalSales.toLocaleString()} so'm</p>
                    <p className="text-[10px] text-amber-500 mt-0.5">{pendingSales.toLocaleString()} so'm kutilmoqda</p>
                  </div>
                </div>

                {/* Total Orders count */}
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 shadow-sm flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Buyurtmalar Soni</p>
                    <p className="text-lg font-bold text-white">{ordersCount} ta buyurtma</p>
                    <p className="text-[10px] text-cyan-400 mt-0.5">{completedCount} tasi yetkazilgan</p>
                  </div>
                </div>

                {/* Conversion performance */}
                <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 shadow-sm flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium">Bajarilish Ko'rsatkichi</p>
                    <p className="text-lg font-bold text-white">
                      {ordersCount > 0 ? Math.round(((ordersCount - pendingCount) / ordersCount) * 100) : 0}%
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{pendingCount} tasi hozirda kutilmoqda</p>
                  </div>
                </div>

              </div>

              {/* Best Selling Products */}
              <div className="bg-slate-900 rounded-xl p-5 border border-slate-800 shadow-sm space-y-4">
                <h4 className="font-bold text-sm text-slate-200">Eng ko'p sotilgan simulated mahsulotlar</h4>
                
                {popularProducts.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6">Xarid qilingan tovarlar statistikasi hozircha mavjud emas.</p>
                ) : (
                  <div className="space-y-3.5">
                    {popularProducts.map((prod, idx) => {
                      const maxQty = Math.max(...popularProducts.map(p => p.qty));
                      const percentage = maxQty > 0 ? (prod.qty / maxQty) * 100 : 0;
                      
                      return (
                        <div key={idx} className="space-y-1.5 text-xs">
                          <div className="flex justify-between font-medium">
                            <span className="text-slate-300 font-semibold">{idx + 1}. {prod.name}</span>
                            <span className="text-cyan-400 font-bold">{prod.qty} dona</span>
                          </div>
                          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-850">
                            <div 
                              className="bg-gradient-to-r from-cyan-600 to-cyan-400 h-full rounded-full transition-all duration-500" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* simulated Delivery Map info */}
              <div className="p-4 bg-slate-900 rounded-xl flex items-start gap-3 text-xs text-slate-300 border border-slate-800">
                <Truck size={18} className="text-cyan-400 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <p className="font-bold text-white">Operator maslahati:</p>
                  <p className="mt-0.5 text-slate-400 leading-relaxed">
                    Ushbu bo'lim simulated rejimda ishlamoqda. Haqiqiy do'kon tizimida barcha buyurtmalar sizning Telegram-botingizga yoki CRM tizimingizga real vaqtda kelib tushadi. Bu esa xizmat ko'rsatish tezligini oshiradi.
                  </p>
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Panel Footer */}
        <div className="bg-slate-900/60 border-t border-slate-800 px-6 py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg text-xs transition-all shadow-md active:scale-98 cursor-pointer border border-slate-700"
          >
            Yopish
          </button>
        </div>

      </div>
    </div>
  );
};
