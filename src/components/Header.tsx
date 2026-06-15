import React, { useState } from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { Appointment } from '../types';

interface HeaderProps {
  onSearch?: (query: string) => void;
  appointments: Appointment[];
  onSelectPatient?: (patientName: string) => void;
}

export default function Header({ onSearch, appointments, onSelectPatient }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Simple autocomplete of patients from appointments
  const filteredPatients = searchQuery.trim()
    ? Array.from(new Set(appointments.map(a => a.patientName)))
        .filter(name => name.toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 5)
    : [];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (onSearch) onSearch(val);
  };

  const handlePatientSelect = (name: string) => {
    setSearchQuery('');
    setShowResults(false);
    if (onSelectPatient) onSelectPatient(name);
  };

  return (
    <header className="h-16 fixed top-0 right-0 w-[calc(100%-260px)] bg-surface-container-lowest border-b border-outline-variant flex items-center justify-between px-6 z-40">
      {/* Search Bar Input */}
      <div className="flex items-center flex-1 relative">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-[18px] h-[18px]" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={handleSearchChange}
            onFocus={() => setShowResults(true)}
            onBlur={() => setTimeout(() => setShowResults(false), 200)}
            placeholder="მოძებნეთ ანალიტიკა, ინვოისები ან პაციენტები..."
            className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-full py-2 pl-10 pr-4 text-xs font-sans font-medium outline-none transition-all placeholder:text-on-surface-variant/60"
          />

          {/* Autocomplete Dropdown Search Results */}
          {showResults && filteredPatients.length > 0 && (
            <div className="absolute top-12 left-0 w-full bg-white border border-outline-variant rounded-xl shadow-xl z-50 p-2">
              <p className="text-[10px] uppercase font-bold text-outline px-3 py-1 font-sans">ნაჩვენებია პაციენტები:</p>
              {filteredPatients.map(name => (
                <button
                  key={name}
                  onMouseDown={() => handlePatientSelect(name)}
                  className="w-full text-left px-3 py-2 text-xs font-sans font-medium text-on-surface hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer"
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Action Tray and Profile */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          {/* Notifications Button */}
          <button className="relative p-2 text-on-surface-variant hover:text-primary active:scale-95 transition-all cursor-pointer rounded-full hover:bg-surface-container-low">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface-container-lowest"></span>
          </button>

          {/* Help Button */}
          <button className="p-2 text-on-surface-variant hover:text-primary active:scale-95 transition-all cursor-pointer rounded-full hover:bg-surface-container-low">
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>

        {/* Separator line */}
        <div className="h-8 w-[1px] bg-outline-variant"></div>

        {/* User Info & Avatar */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="font-sans font-bold text-xs text-on-surface leading-tight">
              ადმინისტრატორი
            </p>
            <p className="text-[10px] font-sans font-semibold text-on-surface-variant leading-tight">
              დირექტორი
            </p>
          </div>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUH8MmEPl86teNsxiNCD7k1TT5F3lb9CaCGKdr4RaLOVYNiKwT1_vsJxcmDwa8qY35-zHkIg_QZUenuENg_MrvikXUPhgXlUCjhs9qBWyIAL_5OQb9R6erO0JNDOLxayqagRNH9r53AKH0ZWjZF3CCAANvrmhYdmbkq6lG6sI_BgFSwY2oZvqZSxjkm--e5TEEymIPByq8WtTdIpNUR36SgGUSqwMna6BFnk-af3UysZO3Bqc_2bXqhRE89Yu88dKrFXog635hhw8" 
            alt="ადმინისტრატორის პროფილი" 
            className="w-10 h-10 rounded-full object-cover border border-outline-variant pointer-events-none"
          />
        </div>
      </div>
    </header>
  );
}
