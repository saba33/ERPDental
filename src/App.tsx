import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import { Lock, User, LogIn, Key, HelpCircle } from 'lucide-react';
import Header from './components/Header';
import CalendarView from './components/CalendarView';
import PatientsView from './components/PatientsView';
import DoctorsView from './components/DoctorsView';
import FinanceView from './components/FinanceView';
import InventoryView from './components/InventoryView';
import SettingsView from './components/SettingsView';
import AppointmentModal from './components/AppointmentModal';

import { Appointment, FinancialRecord, Doctor, InventoryItem, RecentOrder, ShiftMatrix } from './types';
import { 
  INITIAL_DOCTORS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_FINANCES, 
  INITIAL_INVENTORY, 
  INITIAL_ORDERS, 
  INITIAL_SHIFTS, 
  SHIFT_CHANGES_LOGS 
} from './data';

import { AnimatePresence, motion } from 'motion/react';

const getTodayString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getTomorrowString = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('calendar');
  
  // Login auth state
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('dentalpro_is_logged_in') === 'true';
  });
  const [loginError, setLoginError] = useState<string>('');
  const [username, setUsername] = useState<string>('admin@clinic.ge');
  const [password, setPassword] = useState<string>('admin123');

  // Load and manage state
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('dentalpro_appointments');
    const rawData = saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
    const todayStr = getTodayString();
    const tomorrowStr = getTomorrowString();
    return rawData.map((apt: Appointment) => {
      if (apt.date === '2023-10-23') {
        return { ...apt, date: todayStr };
      }
      if (apt.date === '2024-05-24') {
        return { ...apt, date: tomorrowStr };
      }
      return apt;
    });
  });

  const [finances, setFinances] = useState<FinancialRecord[]>(() => {
    const saved = localStorage.getItem('dentalpro_finances');
    const rawData = saved ? JSON.parse(saved) : INITIAL_FINANCES;
    
    const today = new Date();
    const curYear = today.getFullYear();
    const curMonth = String(today.getMonth() + 1).padStart(2, '0');

    return rawData.map((fin: any, index: number) => {
      const branch = fin.branch || (index % 2 === 0 ? 'leonidze' : 'gorgasli');
      
      let dayStr = '15';
      if (fin.date) {
        if (fin.date.includes('-')) {
          const parts = fin.date.split('-');
          dayStr = parts[2] || '15';
        } else {
          const matches = fin.date.match(/(\d+)/);
          if (matches) {
            dayStr = String(matches[1]).padStart(2, '0');
          }
        }
      }
      
      const formattedDate = `${curYear}-${curMonth}-${dayStr}`;
      return {
        ...fin,
        branch,
        date: fin.date && fin.date.includes('-') && !fin.date.includes('2023') && !fin.date.includes('2024')
          ? fin.date
          : formattedDate
      };
    });
  });

  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem('dentalpro_doctors');
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });
  
  const [shifts] = useState<ShiftMatrix[]>(INITIAL_SHIFTS);
  const [shiftChangesLogs] = useState(SHIFT_CHANGES_LOGS);
  
  const [inventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [orders] = useState<RecentOrder[]>(INITIAL_ORDERS);

  // Modal State triggers
  const [activeAppointment, setActiveAppointment] = useState<Appointment | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  
  // Creation defaults passdowns
  const [creationCabinet, setCreationCabinet] = useState<string | undefined>(undefined);
  const [creationTime, setCreationTime] = useState<string | undefined>(undefined);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('dentalpro_is_logged_in', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('dentalpro_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('dentalpro_finances', JSON.stringify(finances));
  }, [finances]);

  useEffect(() => {
    localStorage.setItem('dentalpro_doctors', JSON.stringify(doctors));
  }, [doctors]);

  // Auth Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin@clinic.ge' && password === 'admin123') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('არასწორი მომხმარებლის სახელი ან პაროლი!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleAddDoctor = (newDoc: Doctor) => {
    setDoctors(prev => [...prev, newDoc]);
  };

  // Reset to default
  const handleResetData = () => {
    if (confirm('ნამდვილად გსურთ მონაცემთა ბაზის განულება საწყის ვერსიაზე?')) {
      localStorage.removeItem('dentalpro_appointments');
      localStorage.removeItem('dentalpro_finances');
      setAppointments(INITIAL_APPOINTMENTS);
      setFinances(INITIAL_FINANCES);
      setActiveTab('calendar');
    }
  };

  // Safe Appointment Handlers
  const handleOpenAppointmentModal = (appointment: Appointment | null) => {
    setActiveAppointment(appointment);
    setCreationCabinet(undefined);
    setCreationTime(undefined);
    setShowModal(true);
  };

  const handleOpenNewAppointmentLocally = (cabinet?: string, time?: string) => {
    setActiveAppointment(null);
    setCreationCabinet(cabinet);
    setCreationTime(time);
    setShowModal(true);
  };

  const handleSaveAppointment = (apt: Appointment) => {
    const isEdit = appointments.some(a => a.id === apt.id);

    if (isEdit) {
      // Update appointment
      setAppointments(prev => prev.map(a => a.id === apt.id ? apt : a));

      // Update associated financial record if exists
      setFinances(prev => prev.map(f => {
        if (f.id.replace('TX-', 'APT-') === apt.id || f.patientName === apt.patientName) {
          return {
            ...f,
            serviceType: apt.serviceType,
            doctorName: apt.doctorName,
            amount: apt.amount,
            status: apt.status === 'completed' || apt.status === 'paid' ? 'paid' : apt.status === 'active' ? 'pending' : (apt.status as any),
            branch: apt.branch,
            date: apt.date
          };
        }
        return f;
      }));
    } else {
      // Insert appointment
      setAppointments(prev => [apt, ...prev]);
 
      // Seed dual ledger in finances
      const newFin: FinancialRecord = {
        id: `TX-${apt.id.replace('APT-', '')}`,
        patientName: apt.patientName,
        patientInitials: apt.patientInitials,
        serviceType: apt.serviceType,
        doctorName: apt.doctorName,
        status: apt.status === 'completed' || apt.status === 'paid' ? 'paid' : 'pending',
        date: apt.date,
        amount: apt.amount,
        branch: apt.branch
      };
      setFinances(prev => [newFin, ...prev]);
    }

    setShowModal(false);
  };

  const handleDeleteAppointment = (id: string) => {
    setAppointments(prev => prev.filter(a => a.id !== id));
    setFinances(prev => prev.filter(f => f.id.replace('TX-', 'APT-') !== id));
    setShowModal(false);
  };

  // Cross routing tabs
  const handleViewDoctorProfileDirectly = (doctorName: string) => {
    setActiveTab('doctors');
  };

  const handleSelectPatientDirectly = (patientName: string) => {
    setActiveTab('patients');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans text-on-surface select-none">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md bg-white border border-slate-200 shadow-xl rounded-2xl overflow-hidden p-8 space-y-6"
        >
          {/* Logo & Header */}
          <div className="text-center space-y-2">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-2">
              <Lock className="w-6 h-6 stroke-[2]" />
            </div>
            <h1 className="font-display text-2xl font-extrabold text-primary tracking-tight leading-none">
              DentalPro ERP
            </h1>
            <p className="text-xs font-bold text-on-surface-variant font-sans tracking-wide uppercase">
              ქალაქის სტომატოლოგიური კლინიკა
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-sans font-bold text-on-surface-variant flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-primary" />
                მომხმარებლის სახელი (ელ.ფოსტა)
              </label>
              <input
                type="email"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin@clinic.ge"
                className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-sans font-bold text-on-surface-variant flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-primary" />
                პაროლი
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
              />
            </div>

            {loginError && (
              <motion.p 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-[11px] font-sans font-bold text-error text-center"
              >
                {loginError}
              </motion.p>
            )}

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover active:scale-95 text-on-primary py-3.5 rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-primary/10 transition-all cursor-pointer mt-2"
            >
              <LogIn className="w-4 h-4 stroke-[2.5]" />
              ავტორიზაცია
            </button>
          </form>

          {/* Guidelines & Predefined Demo credentials info block (No registration block) */}
          <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 text-[11px] font-sans font-semibold text-primary/80 space-y-1">
            <p className="font-bold flex items-center gap-1 text-[12px] text-primary">
              <HelpCircle className="w-3.5 h-3.5 inline" />
              დემო ავტორიზაციის მონაცემები:
            </p>
            <p>• მომხმარებელი: <span className="font-bold text-primary">admin@clinic.ge</span></p>
            <p>• პაროლი: <span className="font-bold text-primary">admin123</span></p>
          </div>

          <p className="text-[10px] text-slate-400 font-sans font-bold text-center italic mt-2">
            უსაფრთხოების რეგულაცია: ახალი რეგისტრაციები ხორციელდება ადმინისტრატორის მიერ
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Sidebar - Positioned Fixed (w 260px) */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onNewAppointmentClick={() => handleOpenNewAppointmentLocally()}
        onLogout={handleLogout}
      />

      {/* Main Panel Content Area */}
      <div className="pl-[260px] min-h-screen flex flex-col">
        {/* Header - Fixed on top */}
        <Header 
          appointments={appointments} 
          onSelectPatient={handleSelectPatientDirectly} 
        />

        {/* Content Body */}
        <main className="flex-1 pt-16 h-full pb-10">
          <AnimatePresence mode="wait">
            {activeTab === 'calendar' && (
              <motion.div key="calendar" className="w-full">
                <CalendarView 
                  appointments={appointments}
                  doctors={doctors}
                  onOpenAppointmentDetails={handleOpenAppointmentModal}
                  onOpenNewAppointmentModal={handleOpenNewAppointmentLocally}
                />
              </motion.div>
            )}

            {activeTab === 'patients' && (
              <motion.div key="patients" className="w-full">
                <PatientsView />
              </motion.div>
            )}

            {activeTab === 'doctors' && (
              <motion.div key="doctors" className="w-full">
                <DoctorsView 
                  doctors={doctors}
                  appointments={appointments}
                  shifts={shifts}
                  shiftChangesLogs={shiftChangesLogs}
                  onAddDoctor={handleAddDoctor}
                />
              </motion.div>
            )}

            {activeTab === 'finance' && (
              <motion.div key="finance" className="w-full">
                <FinanceView 
                  finances={finances}
                  doctors={doctors}
                  onViewDoctorProfile={handleViewDoctorProfileDirectly}
                />
              </motion.div>
            )}

            {activeTab === 'inventory' && (
              <motion.div key="inventory" className="w-full">
                <InventoryView 
                  inventory={inventory}
                  orders={orders}
                />
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div key="settings" className="w-full">
                <SettingsView 
                  onResetData={handleResetData}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Booking appointment and Detail Inspector Overlay Modal */}
      {showModal && (
        <AppointmentModal 
          appointment={activeAppointment}
          onClose={() => setShowModal(false)}
          onSave={handleSaveAppointment}
          onDelete={handleDeleteAppointment}
          doctors={doctors}
          defaultCabinet={creationCabinet}
          defaultTime={creationTime}
          appointments={appointments}
        />
      )}
    </div>
  );
}
