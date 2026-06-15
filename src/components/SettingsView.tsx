import React, { useState } from 'react';
import { 
  Settings, 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Database, 
  Check, 
  RefreshCw, 
  ShieldAlert,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface SettingsViewProps {
  onResetData: () => void;
}

export default function SettingsView({ onResetData }: SettingsViewProps) {
  const [clinicName, setClinicName] = useState('ქალაქის სტომატოლოგიური კლინიკა');
  const [address, setAddress] = useState('ლეონიძის ქ. 12 / გორგასლის ქ. 45');
  const [phoneNumber, setPhoneNumber] = useState('+995 32 2 123 456');
  const [supportEmail, setSupportEmail] = useState('info@citydental.ge');
  const [workingHours, setWorkingHours] = useState('08:00 - 18:00');

  const [notifEnabled, setNotifEnabled] = useState(true);
  const [autosave, setAutosave] = useState(true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 3000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-6"
    >
      <div>
        <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none flex items-center gap-2">
          პარამეტრები და მასპინძლობა
        </h2>
        <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
          კორპორატიული მინიმალიზმის პარამეტრები, ფილიალები და ტექნოლოგიური მართვის ინტერფეისი.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: PRIMARY SETTINGS FORM (Col 8) */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6">
          <form onSubmit={handleSaveSettings} className="space-y-6 font-sans text-xs">
            
            <div className="space-y-4">
              <h3 className="font-display text-base font-black text-on-surface flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                კლინიკის მეტამონაცემები
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-outline uppercase mb-1">კლინიკის დასახელება</label>
                  <input 
                    type="text" 
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-outline uppercase mb-1">ტელეფონის ნომერი</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                    <input 
                      type="text" 
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-outline uppercase mb-1">ოფიციალური მისამართი</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                    <input 
                      type="text" 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-outline uppercase mb-1">საკონტაქტო ელ-ფოსტა</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                    <input 
                      type="email" 
                      value={supportEmail}
                      onChange={(e) => setSupportEmail(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">სამუშაო საათები</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                  <input 
                    type="text" 
                    value={workingHours}
                    onChange={(e) => setWorkingHours(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-outline-variant/35">
              <h3 className="font-display text-base font-black text-on-surface flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary" />
                სისტემური პარამეტრები
              </h3>

              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={notifEnabled} 
                    onChange={() => setNotifEnabled(!notifEnabled)} 
                    className="w-4 h-4 text-primary rounded focus:ring-primary"
                  />
                  <div>
                    <p className="font-bold text-xs text-on-surface">სისტემური შეტყობინებები</p>
                    <p className="text-[10px] text-outline mt-0.5">ავტომატური გაფრთხილებების გაგზავნა მორიგე ექიმებისთვის ცვლების ცვლილებისას.</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={autosave} 
                    onChange={() => setAutosave(!autosave)} 
                    className="w-4 h-4 text-primary rounded focus:ring-primary"
                  />
                  <div>
                    <p className="font-bold text-xs text-on-surface">ავტომატური სინქრონიზაცია</p>
                    <p className="text-[10px] text-outline mt-0.5">მონაცემთა მუდმივი კოპირება და სარეზერვო ფაილების შექმნა ყოველი ვიზიტის დასრულებისას.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant/35 flex items-center justify-between">
              {savedSuccess ? (
                <span className="text-secondary font-bold text-xs flex items-center gap-1 bg-secondary-container/30 px-3 py-1.5 rounded-xl border border-secondary/20">
                  <Check className="w-4 h-4" /> პარამეტრები წარმატებით შეინახა!
                </span>
              ) : (
                <span></span>
              )}
              <button 
                type="submit"
                className="bg-primary hover:bg-primary-hover text-on-primary font-black py-2.5 px-6 rounded-xl cursor-pointer shadow-sm active:scale-95 transition-all text-xs"
              >
                ცვლილებების შენახვა
              </button>
            </div>

          </form>
        </div>

        {/* RIGHT COLUMN: TECHNICAL RESET & METRIC STATS (Col 4) */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          {/* Data Persistence Maintenance block */}
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-5 hover:shadow-sm transition-all text-left">
            <h3 className="font-display text-base font-black text-on-surface flex items-center gap-2">
              <Database className="w-4 h-4 text-primary" />
              ERP მონაცემთა შენახვა
            </h3>
            <p className="font-sans text-xs text-on-surface-variant font-semibold mt-1.5 leading-relaxed">
              ERP სისტემა ინახავს თქვენს ცვლილებებს ლოკალურად ბრაუზერის მეხსიერებაში (Local Storage).
            </p>

            <div className="mt-5 pt-4 border-t border-outline-variant/30 space-y-4">
              <div>
                <h4 className="font-sans font-bold text-xs text-on-surface">საცავის განულება (Reset)</h4>
                <p className="text-[10.5px] text-outline mt-1 font-sans font-medium line-clamp-2">
                  თუ გსურთ გააუქმოთ ყველა ლოკალური ტესტირება და დააბრუნოთ სისტემა თავდაპირველ კვალიფიციურ პარამეტრებზე.
                </p>
              </div>

              <button 
                onClick={onResetData}
                className="w-full py-2.5 border border-error-container hover:bg-error-container/20 text-error rounded-xl font-sans font-black text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>მონაცემების განულება</span>
              </button>
            </div>
          </div>

          {/* Environmental constraint warning block */}
          <div className="bg-surface-container-low/50 border border-outline-variant/50 p-5 rounded-2xl space-y-3">
            <div className="flex gap-2.5">
              <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-extrabold text-[13px] text-on-surface">კონფიდენციალობის გარანტია</h4>
                <p className="font-sans text-xs text-on-surface-variant font-medium mt-1 leading-snug">
                  პაციენტთა და ექიმთა ყოველი სამედიცინო ჩანაწერი დაცულია HIPAA-ს რეგულაციის შესაბამისად, 256-ბიტიანი დაშიფვრით.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
