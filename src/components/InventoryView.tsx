import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Search, 
  ArrowRight, 
  Truck, 
  TrendingUp, 
  Filter, 
  BriefcaseMedical, 
  AlertTriangle, 
  CheckCircle, 
  X,
  FileSpreadsheet
} from 'lucide-react';
import { InventoryItem, RecentOrder } from '../types';
import { motion } from 'motion/react';

interface InventoryViewProps {
  inventory: InventoryItem[];
  orders: RecentOrder[];
}

export default function InventoryView({ inventory, orders }: InventoryViewProps) {
  const [localInventory, setLocalInventory] = useState<InventoryItem[]>(inventory);
  const [localOrders, setLocalOrders] = useState<RecentOrder[]>(orders);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // New Item and Order Modal toggle states
  const [showAddStockModal, setShowAddStockModal] = useState<boolean>(false);
  const [showNewOrderModal, setShowNewOrderModal] = useState<boolean>(false);

  // New Item Form
  const [newItemName, setNewItemName] = useState<string>('');
  const [newItemCategory, setNewItemCategory] = useState<string>('ქირურგია');
  const [newItemQty, setNewItemQty] = useState<number>(50);
  const [newItemUnit, setNewItemUnit] = useState<string>('ერთეული');

  // Supplier Order Form
  const [orderVendor, setOrderVendor] = useState<string>('');
  const [orderDesc, setOrderDesc] = useState<string>('');
  const [orderDate, setOrderDate] = useState<string>('24 ნოე');

  // Filtering list
  const filteredInventory = localInventory.filter(item => {
    const sMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const cMatch = categoryFilter === 'all' || item.category === categoryFilter;
    
    let stMatch = true;
    if (statusFilter !== 'all') {
      stMatch = item.status === statusFilter;
    }
    return sMatch && cMatch && stMatch;
  });

  const getStatusGeorgian = (status: string) => {
    switch(status) {
      case 'in_stock': return 'მარაგშია';
      case 'low_stock': return 'მცირე მარაგი';
      default: return 'ამოწურულია';
    }
  };

  const handleAddStockItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName) return;

    let stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock' = 'in_stock';
    if (newItemQty === 0) stockStatus = 'out_of_stock';
    else if (newItemQty <= 10) stockStatus = 'low_stock';

    const newItem: InventoryItem = {
      id: `INV-00${Math.floor(100 + Math.random() * 900)}`,
      name: newItemName,
      category: newItemCategory,
      quantity: newItemQty,
      unit: newItemUnit,
      status: stockStatus,
      lastReceipt: 'დღეს ERP-ით'
    };

    setLocalInventory(prev => [newItem, ...prev]);
    setShowAddStockModal(false);

    // Reset fields
    setNewItemName('');
    setNewItemQty(50);
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderVendor || !orderDesc) return;

    const newOrd: RecentOrder = {
      id: `ORD-00${Math.floor(10 + Math.random() * 90)}`,
      vendor: orderVendor,
      description: orderDesc,
      status: 'pending',
      expectedDate: orderDate
    };

    setLocalOrders(prev => [newOrd, ...prev]);
    setShowNewOrderModal(false);

    // Reset forms
    setOrderVendor('');
    setOrderDesc('');
  };

  const handleDeleteItem = (id: string) => {
    setLocalInventory(prev => prev.filter(item => item.id !== id));
  };

  const handleIncreaseQty = (id: string) => {
    setLocalInventory(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = item.quantity + 10;
        return {
          ...item,
          quantity: nextQty,
          status: nextQty > 10 ? 'in_stock' : nextQty > 0 ? 'low_stock' : 'out_of_stock'
        };
      }
      return item;
    }));
  };

  // Supply consumption trend calculations
  const totalItems = localInventory.length;
  const lowStockItems = localInventory.filter(item => item.status === 'low_stock' || item.status === 'out_of_stock').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none">
            ინვენტარი და მარაგები
          </h2>
          <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
            სამედიცინო ხელსაწყოებისა და ერთჯერადი სტომატოლოგიური სახარჯი მასალების მუდმივი მონიტორინგი.
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setShowNewOrderModal(true)}
            className="border border-outline hover:bg-surface-container px-4 py-2.5 rounded-xl font-sans font-bold text-xs text-on-surface cursor-pointer flex items-center gap-2"
          >
            <Truck className="w-4 h-4 text-primary" />
            <span>მომწოდებლის შეკვეთა</span>
          </button>
          <button 
            onClick={() => setShowAddStockModal(true)}
            className="bg-primary hover:bg-primary-hover active:scale-95 text-on-primary px-4 py-2.5 rounded-xl font-sans font-bold text-xs cursor-pointer flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>მარაგის დამატება</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: SUPPLY INVENTORY DATABASE (Col 8) */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden hover:shadow-sm duration-300 transition-all">
          
          {/* Inner search & categorization tab header */}
          <div className="p-5 border-b border-outline-variant/40 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="მოძებნეთ მარაგი, კოდი..."
                className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl py-2 pl-9 pr-4 text-xs font-sans font-semibold outline-none transition-all"
              />
            </div>

            <div className="flex gap-2 w-full md:w-auto">
              <select 
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-sans font-bold px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-primary text-on-surface cursor-pointer flex-1 md:flex-none"
              >
                <option value="all">ყველა კატეგორია</option>
                <option value="ქირურგია">ქირურგია</option>
                <option value="ანესთეზია">ანესთეზია</option>
                <option value="ჰიგიენა">ჰიგიენა</option>
                <option value="რესტავრაცია">რესტავრაცია</option>
              </select>

              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-sans font-bold px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-primary text-on-surface cursor-pointer flex-1 md:flex-none"
              >
                <option value="all">სტატუსი: ყველა</option>
                <option value="in_stock">მარაგშია</option>
                <option value="low_stock">მცირე მარაგი</option>
                <option value="out_of_stock">ამოწურულია</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-5 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase">ინვენტარის დასახელება</th>
                  <th className="px-5 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase">კატეგორია</th>
                  <th className="px-5 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase text-center">რაოდენობა</th>
                  <th className="px-5 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase">ეკოლოგიური სტატუსი</th>
                  <th className="px-5 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase">ქმედებები</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-container-low/40 transition-all group">
                      <td className="px-5 py-3.5">
                        <p className="font-sans font-bold text-xs text-on-surface group-hover:text-primary transition-colors">
                          {item.name}
                        </p>
                        <p className="text-[9px] font-mono text-outline font-bold mt-0.5">
                          კოდი: {item.id} • ბოლო მიღება: {item.lastReceipt}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="px-2 py-0.5 bg-surface-container text-on-surface-variant font-sans font-bold text-[10px] rounded border border-outline-variant/20">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-display font-extrabold text-xs text-on-surface text-center">
                        {item.quantity} <span className="text-[10px] text-outline font-sans font-normal">{item.unit}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        {item.status === 'in_stock' && (
                          <div className="inline-flex items-center gap-1.5 text-secondary bg-secondary-container/20 border border-secondary/20 px-2.5 py-0.5 rounded-full font-sans font-bold text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                            <span>მარაგშია</span>
                          </div>
                        )}
                        {item.status === 'low_stock' && (
                          <div className="inline-flex items-center gap-1.5 text-amber-500 bg-amber-500/10 border border-amber-400 px-2.5 py-0.5 rounded-full font-sans font-bold text-[10px] animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            <span>მცირე მარაგი</span>
                          </div>
                        )}
                        {item.status === 'out_of_stock' && (
                          <div className="inline-flex items-center gap-1.5 text-error bg-error/10 border border-error/20 px-2.5 py-0.5 rounded-full font-sans font-bold text-[10px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                            <span>ამოწურულია</span>
                          </div>
                        )}
                      </td>
                      <td className="px-5 py-3.5 flex items-center gap-1">
                        <button 
                          onClick={() => handleIncreaseQty(item.id)}
                          className="px-2 py-1 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded text-[10px] font-sans font-bold cursor-pointer transition-all"
                          title="10 ერთეულის დამატება"
                        >
                          +10
                        </button>
                        <button 
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1 text-on-surface-variant hover:text-error rounded hover:bg-surface-container transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-xs font-sans text-outline italic font-medium">
                      მარაგები ცარიელია
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT COLUMN: SUPPLIERS LOGS & USAGE GRAPH (Col 4) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          {/* Recent Orders log area */}
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-5 hover:shadow-sm duration-300 transition-all">
            <h3 className="font-display text-base font-black text-on-surface flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              მომავალი შეკვეთები
            </h3>
            <p className="font-sans text-xs text-on-surface-variant font-semibold mt-1">
              აქტიური შესყიდვები მომწოდებლებთან.
            </p>

            <div className="space-y-3 mt-4 divide-y divide-outline-variant/30">
              {localOrders.map((ord) => (
                <div key={ord.id} className="pt-3 first:pt-0 flex flex-col gap-1 text-left">
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-extrabold text-xs text-on-surface">{ord.vendor}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-sans font-bold uppercase tracking-wide border ${
                      ord.status === 'on_way' 
                        ? 'bg-primary/10 text-primary border-primary/20 animate-pulse'
                        : ord.status === 'processing' 
                        ? 'bg-amber-500/10 text-amber-600 border-amber-300'
                        : 'bg-surface-container text-on-surface-variant border-outline-variant'
                    }`}>
                      {ord.status === 'on_way' ? 'გზაშია' : ord.status === 'processing' ? 'დამუშავება' : 'მოლოდინი'}
                    </span>
                  </div>
                  <p className="text-xs font-sans text-on-surface-variant font-medium mt-0.5">
                    {ord.description}
                  </p>
                  <span className="text-[10px] font-mono text-outline font-bold mt-0.5 block">
                    მოხვედრის ვადა: {ord.expectedDate}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Supply consumption trend analytics card */}
          <div className="bg-gradient-to-br from-primary-fixed to-primary-fixed-dim/40 border border-primary/10 rounded-2xl p-5 hover:shadow-md transition-all">
            <span className="text-[9px] font-mono font-black text-primary uppercase tracking-widest">ანალიტიკური ანგარიში</span>
            <h3 className="font-display text-lg font-black text-on-primary-fixed mt-1">მოხმარების ანალიტიკა</h3>
            <p className="font-sans text-xs text-on-primary-fixed-variant/90 mt-1 leading-snug">
              ერთჯერადი მასალების ხარჯვა <span className="font-bold text-primary">+15% წინა თვეზე</span> მზარდია.
            </p>

            {/* Micro visual progression bar */}
            <div className="mt-5 space-y-1 w-full">
              <div className="flex justify-between text-[10px] font-sans font-bold text-on-primary-fixed-variant">
                <span>კრიტიკული მარაგი</span>
                <span>{lowStockItems} / {totalItems} ელემენტი</span>
              </div>
              <div className="w-full bg-white/50 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-error h-full rounded-full" 
                  style={{ width: `${(lowStockItems / totalItems) * 100}%` }}
                ></div>
              </div>
            </div>
            
            <p className="text-[10px] text-on-primary-fixed-variant/80 italic font-sans font-medium mt-3.5">
              რეკომენდებულია დამცავი ხელთათმანებისა და სტერილური მასალების მარაგის დროული შევსება.
            </p>
          </div>

        </div>
      </div>

      {/* MODAL 1: ADD STOCK ITEM */}
      {showAddStockModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-55">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-sm w-full p-6 border border-outline-variant shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <h3 className="font-display font-black text-lg text-on-surface">ახალი მარაგის დამატება</h3>
              <button 
                onClick={() => setShowAddStockModal(false)}
                className="text-on-surface-variant hover:text-primary p-1 rounded-full cursor-pointer hover:bg-surface-container"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddStockItem} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">დასახელება</label>
                <input 
                  type="text" 
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="მაგ: სტერილური ხელთათმანები (L)"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">კატეგორია</label>
                  <select 
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-bold outline-none text-xs cursor-pointer"
                  >
                    <option value="ქირურგია">ქირურგია</option>
                    <option value="ანესთეზია">ანესთეზია</option>
                    <option value="ჰიგიენა">ჰიგიენა</option>
                    <option value="რესტავრაცია">რესტავრაცია</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">საზომი ერთეული</label>
                  <input 
                    type="text" 
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    placeholder="მაგ: კოლოფი, ამპულა"
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">ინტენსიური რაოდენობა</label>
                <input 
                  type="number" 
                  value={newItemQty}
                  onChange={(e) => setNewItemQty(Math.max(0, parseInt(e.target.value) || 0))}
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowAddStockModal(false)}
                  className="flex-1 border border-outline hover:bg-surface-container px-4 py-2.5 rounded-xl font-bold text-on-surface cursor-pointer text-xs"
                >
                  გაუქმება
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-hover text-on-primary px-4 py-2.5 rounded-xl font-bold cursor-pointer shadow-sm text-xs"
                >
                  დამატება
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* MODAL 2: VENDOR SUPPLIER ORDER */}
      {showNewOrderModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-55">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-sm w-full p-6 border border-outline-variant shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <h3 className="font-display font-black text-lg text-on-surface">მომწოდებლის შეკვეთის გაფორმება</h3>
              <button 
                onClick={() => setShowNewOrderModal(false)}
                className="text-on-surface-variant hover:text-primary p-1 rounded-full cursor-pointer hover:bg-surface-container"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-4 font-sans text-xs">
              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">კომპანია / მომწოდებელი</label>
                <input 
                  type="text" 
                  required
                  value={orderVendor}
                  onChange={(e) => setOrderVendor(e.target.value)}
                  placeholder="მაგ: MedSupply Co. ან DentalEquip"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">ნივთების აღწერა</label>
                <textarea 
                  required
                  value={orderDesc}
                  onChange={(e) => setOrderDesc(e.target.value)}
                  placeholder="სტერილური საცმები, ხელსაწმენდები..."
                  rows={3}
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">მოსალოდნელი ვადა</label>
                <input 
                  type="text" 
                  value={orderDate}
                  onChange={(e) => setOrderDate(e.target.value)}
                  placeholder="მაგ: 14 ნოე, 20 ოქტ"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 font-semibold outline-none focus:border-primary text-xs"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowNewOrderModal(false)}
                  className="flex-1 border border-outline hover:bg-surface-container px-4 py-2.5 rounded-xl font-bold text-on-surface cursor-pointer text-xs"
                >
                  გაუქმება
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-hover text-on-primary px-4 py-2.5 rounded-xl font-bold cursor-pointer shadow-sm text-xs"
                >
                  შეკვეთა
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </motion.div>
  );
}
