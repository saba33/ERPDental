import React from 'react';
import { 
  CalendarDays, 
  Users, 
  BriefcaseMedical, 
  DollarSign, 
  Package, 
  Settings, 
  Plus,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNewAppointmentClick: () => void;
  onLogout?: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onNewAppointmentClick, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'calendar', label: 'კალენდარი', icon: CalendarDays },
    { id: 'patients', label: 'პაციენტები', icon: Users },
    { id: 'doctors', label: 'ექიმები', icon: BriefcaseMedical },
    { id: 'finance', label: 'ფინანსები', icon: DollarSign },
    { id: 'inventory', label: 'ინვენტარი', icon: Package },
    { id: 'settings', label: 'პარამეტრები', icon: Settings }
  ];

  return (
    <aside className="w-[260px] h-screen fixed left-0 top-0 bg-surface-container-lowest border-r border-outline-variant flex flex-col py-6 z-50">
      {/* Clinic Logo Header */}
      <div className="px-6 mb-8">
        <h1 className="font-display text-2xl font-extrabold text-primary tracking-tight leading-none">
          DentalPro ERP
        </h1>
        <p className="text-[11px] font-medium text-on-surface-variant font-sans tracking-wide mt-1 uppercase">
          ქალაქის სტომატოლოგიური კლინიკა
        </p>
      </div>

      {/* Primary Action Button */}
      <div className="px-4 mb-6">
        <button 
          onClick={onNewAppointmentClick}
          className="w-full bg-primary hover:bg-primary-hover active:scale-95 text-on-primary py-3 px-4 rounded-xl font-sans font-semibold text-sm flex items-center justify-center gap-2 shadow-md shadow-primary/10 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>+ ახალი ვიზიტი</span>
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left font-sans font-medium text-[15px] group cursor-pointer ${
                isActive 
                  ? 'bg-surface-container-low text-primary border-l-4 border-primary font-bold shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <Icon className={`w-[18px] h-[18px] transition-transform group-hover:scale-105 ${
                isActive ? 'text-primary' : 'text-on-surface-variant'
              }`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer Operator Card & Logout Action */}
      <div className="px-4 mt-auto space-y-3">
        <div className="p-3 bg-surface-container-low rounded-xl flex items-center gap-3 border border-outline-variant/30">
          <div className="w-9 h-9 rounded-full bg-primary-fixed/60 text-on-primary-fixed font-bold flex items-center justify-center text-sm shrink-0">
            ა
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-sans font-semibold text-xs text-on-surface truncate">
              ანი ბერიძე
            </p>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-sans font-medium">
              მთავარი ადმინი
            </p>
          </div>
          <div className="w-2 h-2 rounded-full bg-secondary animate-pulse shrink-0"></div>
        </div>

        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 hover:text-rose-700 font-sans font-bold text-xs cursor-pointer active:scale-95 transition-all"
          >
            <LogOut className="w-4 h-4 stroke-[2.5]" />
            <span>სისტემიდან გამოსვლა</span>
          </button>
        )}
      </div>
    </aside>
  );
}
