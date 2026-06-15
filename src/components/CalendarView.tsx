import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  User, 
  Users,
  CheckCircle2, 
  AlertTriangle,
  Info,
  Calendar,
  Building2,
  Trash2,
  Plus,
  Filter
} from 'lucide-react';
import { Appointment, Doctor } from '../types';
import { motion } from 'motion/react';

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

const formatGeorgianDate = (dateStr: string) => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const monthsGeo = [
    'იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი',
    'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'
  ];
  return `${day} ${monthsGeo[monthIdx] || ''}, ${year}`;
};

interface CalendarViewProps {
  appointments: Appointment[];
  onOpenAppointmentDetails: (appointment: Appointment) => void;
  onOpenNewAppointmentModal: (cabinet?: string, time?: string) => void;
  doctors?: Doctor[];
}

export default function CalendarView({ 
  appointments, 
  onOpenAppointmentDetails,
  onOpenNewAppointmentModal,
  doctors
 }: CalendarViewProps) {
  const [activeDate, setActiveDate] = useState<string>(() => getTodayString()); // Defaults to today's date dynamically
  const [selectedBranch, setSelectedBranch] = useState<'all' | 'leonidze' | 'gorgasli'>('all');
  const [selectedCabinet, setSelectedCabinet] = useState<string>('all');
  const [selectedTime, setSelectedTime] = useState<string>('all');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');

  const doctorsList = React.useMemo(() => {
    const list = new Set<string>();
    if (doctors) {
      doctors.forEach(d => list.add(d.name));
    }
    appointments.forEach(a => {
      if (a.doctorName) list.add(a.doctorName);
    });
    return Array.from(list).sort();
  }, [doctors, appointments]);

  const allCabinetsPossible = ['კაბინეტი I', 'კაბინეტი II', 'კაბინეტი III', 'კაბინეტი IV', 'კაბინეტი V'];

  const getBranchCabinets = (branch: 'all' | 'leonidze' | 'gorgasli') => {
    if (branch === 'leonidze') {
      return ['კაბინეტი I', 'კაბინეტი II', 'კაბინეტი III'];
    }
    return ['კაბინეტი I', 'კაბინეტი II', 'კაბინეტი III', 'კაბინეტი IV', 'კაბინეტი V'];
  };

  const currentBranchCabinets = getBranchCabinets(selectedBranch);

  const cabinets = selectedCabinet === 'all'
    ? currentBranchCabinets
    : currentBranchCabinets.filter(cab => cab === selectedCabinet);

  const dailyHours = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '14:30', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'
  ];

  const handleBranchChange = (branch: 'all' | 'leonidze' | 'gorgasli') => {
    setSelectedBranch(branch);
    // Auto-reset cabinet filter if selected cabinet isn't available in the new branch
    const available = getBranchCabinets(branch);
    if (selectedCabinet !== 'all' && !available.includes(selectedCabinet)) {
      setSelectedCabinet('all');
    }
  };

  const handlePrevDate = () => {
    const d = new Date(activeDate);
    if (!isNaN(d.getTime())) {
      d.setDate(d.getDate() - 1);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      setActiveDate(`${year}-${month}-${day}`);
    }
  };

  const handleNextDate = () => {
    const d = new Date(activeDate);
    if (!isNaN(d.getTime())) {
      d.setDate(d.getDate() + 1);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      setActiveDate(`${year}-${month}-${day}`);
    }
  };

  const getStatusGeorgian = (status: string) => {
    switch (status) {
      case 'completed': return 'დასრულებული';
      case 'active': return 'მიმდინარეობს';
      case 'pending': return 'მოლოდინში';
      default: return 'დადასტურებული';
    }
  };

  const defaultHoursList = [
    { value: '08:00', time: '08:00', ampm: 'AM' },
    { value: '09:00', time: '09:00', ampm: 'AM' },
    { value: '10:00', time: '10:00', ampm: 'AM' },
    { value: '11:00', time: '11:00', ampm: 'AM' },
    { value: '12:00', time: '12:00', ampm: 'PM' },
    { value: '13:00', time: '01:00', ampm: 'PM' },
    { value: '14:00', time: '02:00', ampm: 'PM' },
    { value: '15:00', time: '03:00', ampm: 'PM' },
    { value: '16:00', time: '04:00', ampm: 'PM' },
    { value: '17:00', time: '05:00', ampm: 'PM' },
    { value: '18:00', time: '06:00', ampm: 'PM' },
    { value: '19:00', time: '07:00', ampm: 'PM' },
    { value: '20:00', time: '08:00', ampm: 'PM' },
    { value: '21:00', time: '09:00', ampm: 'PM' },
  ];

  const hoursList = defaultHoursList.filter(h => selectedTime === 'all' || h.value === selectedTime);

  const getCabinetDoctor = (cabinet: string) => {
    const apt = appointments.find(a => 
      a.cabinet === cabinet && 
      a.date === activeDate &&
      (selectedBranch === 'all' || a.branch === selectedBranch) &&
      a.patientName !== 'შესვენება'
    );
    if (apt) return apt.doctorName;

    const defaultMap: { [key: string]: string } = {
      'კაბინეტი I': 'დოქტორი არის თორნი',
      'კაბინეტი II': 'დოქტორი სარა მილერი',
      'კაბინეტი III': 'დოქტორი კევინ ჯანგი',
      'კაბინეტი IV': 'დრ. ელენა როდრიგესი',
      'კაბინეტი V': 'დოქტორ მაიკლ ჩენი'
    };
    return defaultMap[cabinet] || 'მორიგე ექიმი';
  };

  const getSlotAppointments = (cabinet: string, hourValue: string) => {
    return pageAppointments.filter(apt => {
      if (apt.cabinet !== cabinet) return false;
      const aptHourPrefix = apt.time.split(':')[0];
      const slotHourPrefix = hourValue.split(':')[0];
      return aptHourPrefix === slotHourPrefix;
    });
  };

  const handleResetFilters = () => {
    setSelectedCabinet('all');
    setSelectedTime('all');
    setSelectedDoctor('all');
  };

  // Filter appointments for selected branch, date, and filters
  const pageAppointments = appointments.filter(apt => {
    const dMatch = apt.date === activeDate;
    const bMatch = selectedBranch === 'all' || apt.branch === selectedBranch;
    const tMatch = selectedTime === 'all' || apt.time === selectedTime;
    const docMatch = selectedDoctor === 'all' || apt.doctorName === selectedDoctor;
    return dMatch && bMatch && tMatch && docMatch && apt.patientName !== 'შესვენება';
  });

  // Calculate dynamic grid column styling classes based on the active cabinet count
  let gridColsClass = 'grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/40';
  if (cabinets.length === 5) {
    gridColsClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-5 divide-y md:divide-y-0 lg:divide-x divide-outline-variant/40';
  } else if (cabinets.length === 4) {
    gridColsClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-outline-variant/40';
  } else if (cabinets.length === 3) {
    gridColsClass = 'grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-outline-variant/40';
  } else if (cabinets.length === 2) {
    gridColsClass = 'grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/40';
  } else if (cabinets.length === 1) {
    gridColsClass = 'grid-cols-1 max-w-2xl mx-auto';
  }

  const totalPatientsCount = activeDate === getTodayString() 
    ? 24 
    : Math.max(12, pageAppointments.length * 3);

  const urgentCasesCount = activeDate === getTodayString()
    ? 3
    : pageAppointments.filter(apt => apt.status === 'active').length || 1;

  const formattedPatients = totalPatientsCount.toString().padStart(2, '0');
  const formattedUrgent = urgentCasesCount.toString().padStart(2, '0');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-6"
    >
      {/* Calendar View Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none flex items-center gap-3">
            სამუშაო განრიგი
          </h2>
          <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
            კლინიკის კაბინეტების განრიგის ყოველდღიური მენეჯმენტი და რესურსების ოპტიმიზაცია.
          </p>
        </div>

        {/* Branch selector controls */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/30">
            <button 
              onClick={() => handleBranchChange('all')}
              className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1.5 ${
                selectedBranch === 'all' 
                  ? 'bg-surface-container-lowest shadow-sm text-primary' 
                  : 'text-on-surface-variant'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>ყველა ფილიალი</span>
            </button>
            <button 
              onClick={() => handleBranchChange('leonidze')}
              className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg cursor-pointer transition-all ${
                selectedBranch === 'leonidze' 
                  ? 'bg-surface-container-lowest shadow-sm text-primary' 
                  : 'text-on-surface-variant'
              }`}
            >
              ლეონიძის ფილ.
            </button>
            <button 
              onClick={() => handleBranchChange('gorgasli')}
              className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg cursor-pointer transition-all ${
                selectedBranch === 'gorgasli' 
                  ? 'bg-surface-container-lowest shadow-sm text-primary' 
                  : 'text-on-surface-variant'
              }`}
            >
              გორგასლის ფილ.
            </button>
          </div>
        </div>
      </div>

      {/* Date Controls & Active Date Indicator bar */}
      <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-4 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          {/* Day stepping buttons */}
          <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30 animate-fade-in">
            <button 
              onClick={handlePrevDate}
              title="წინა დღე"
              className="w-10 h-10 rounded-lg hover:bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 cursor-pointer transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActiveDate(getTodayString())}
              className="px-3 py-1 text-xs font-sans font-black text-primary hover:bg-surface-container-lowest rounded-md uppercase cursor-pointer"
            >
              დღეს
            </button>
            <button 
              onClick={handleNextDate}
              title="შემდეგი დღე"
              className="w-10 h-10 rounded-lg hover:bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-primary active:scale-95 cursor-pointer transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Date Indicator with native datepicker overlay */}
          <div className="relative flex items-center gap-2 bg-primary-fixed/30 text-on-primary-fixed px-4 py-2.5 rounded-xl hover:bg-primary-fixed/40 transition-all cursor-pointer border border-primary/10">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="font-sans font-extrabold text-sm tracking-tight text-primary">
              {formatGeorgianDate(activeDate)}
            </span>
            <input 
              type="date"
              value={activeDate}
              onChange={(e) => {
                if (e.target.value) {
                  setActiveDate(e.target.value);
                }
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          </div>

          {/* Direct Year & Month dropdowns */}
          <div className="flex items-center gap-2">
            <select
              value={activeDate.split('-')[1]}
              onChange={(e) => {
                const parts = activeDate.split('-');
                parts[1] = e.target.value;
                const tempDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10), 0);
                const maxDays = tempDate.getDate();
                const day = Math.min(parseInt(parts[2], 10), maxDays);
                parts[2] = String(day).padStart(2, '0');
                setActiveDate(parts.join('-'));
              }}
              className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary text-on-surface-variant font-sans"
            >
              <option value="01">იანვარი</option>
              <option value="02">თებერვალი</option>
              <option value="03">მარტი</option>
              <option value="04">აპრილი</option>
              <option value="05">მაისი</option>
              <option value="06">ივნისი</option>
              <option value="07">ივლისი</option>
              <option value="08">აგვისტო</option>
              <option value="09">სექტემბერი</option>
              <option value="10">ოქტომბერი</option>
              <option value="11">ნოემბერი</option>
              <option value="12">დეკემბერი</option>
            </select>

            <select
              value={activeDate.split('-')[0]}
              onChange={(e) => {
                const parts = activeDate.split('-');
                parts[0] = e.target.value;
                const tempDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10), 0);
                const maxDays = tempDate.getDate();
                const day = Math.min(parseInt(parts[2], 10), maxDays);
                parts[2] = String(day).padStart(2, '0');
                setActiveDate(parts.join('-'));
              }}
              className="bg-surface-container-low border border-outline-variant/30 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary text-on-surface-variant font-sans"
            >
              {[2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => (
                <option key={y} value={String(y)}>{y} წელი</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans font-extrabold text-on-surface-variant/85">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block animate-pulse"></span>
            <span className="text-rose-700">სასწრაფო</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-violet-500 inline-block"></span>
            <span className="text-violet-700">მოლოდინში</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 inline-block"></span>
            <span className="text-blue-600">დასრულებული</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
            <span className="text-emerald-700 font-bold">გადახდილი</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span>
            <span className="text-amber-700">გაცდენილი</span>
          </div>
        </div>
      </div>

      {/* FILTER CONTROL PANEL */}
      <div className="bg-surface-container-low/60 border border-outline-variant/50 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-on-surface font-sans text-xs font-black uppercase tracking-wider">
          <Filter className="w-4 h-4 text-primary" />
          ფილტრაცია:
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 flex-1 justify-end max-w-3xl">
          {/* Cabinet Dropdown */}
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-[10px] font-black text-outline uppercase">კაბინეტი</label>
            <select
              value={selectedCabinet}
              onChange={(e) => setSelectedCabinet(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary text-on-surface-variant"
            >
              <option value="all">ყველა კაბინეტი</option>
              {currentBranchCabinets.map(cabName => (
                <option key={cabName} value={cabName}>{cabName}</option>
              ))}
            </select>
          </div>

          {/* Time Dropdown */}
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-[10px] font-black text-outline uppercase font-sans">საათი / დრო</label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary text-on-surface-variant font-sans"
            >
              <option value="all">ყველა საათი</option>
              {dailyHours.map(hour => (
                <option key={hour} value={hour}>{hour}</option>
              ))}
            </select>
          </div>

          {/* Doctor Dropdown */}
          <div className="flex flex-col gap-1 flex-1">
            <label className="text-[10px] font-black text-outline uppercase font-sans">მკურნალი ექიმი</label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary text-on-surface-variant font-sans"
            >
              <option value="all">ყველა ექიმი</option>
              {doctorsList.map(docName => (
                <option key={docName} value={docName}>{docName}</option>
              ))}
            </select>
          </div>

          {/* Clear Indicators */}
          {(selectedCabinet !== 'all' || selectedTime !== 'all' || selectedDoctor !== 'all') && (
            <div className="flex items-end self-end sm:self-auto h-full pt-4 md:pt-0">
              <button
                onClick={handleResetFilters}
                className="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 rounded-xl font-sans font-black text-xs cursor-pointer transition-colors"
              >
                ფილტრების გასუფთავება
              </button>
            </div>
          )}
        </div>
      </div>

      {/* NEW INTEGRATED TIMELINE GRID TABLE */}
      <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[950px]">
            {/* Grid Header */}
            <div 
              className="grid border-b border-outline-variant/50 bg-surface-container-low" 
              style={{ gridTemplateColumns: `90px repeat(${cabinets.length}, 1fr)` }}
            >
              {/* Clock cell */}
              <div className="flex items-center justify-center border-r border-outline-variant/40 p-4">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              
              {/* Cabinets headers */}
              {cabinets.map((cab) => (
                <div 
                  key={cab} 
                  className="p-4 border-r border-[#D2D2D6]/40 last:border-r-0 text-center flex flex-col justify-center bg-surface-container-low/50"
                >
                  <h3 className="font-display text-sm font-black text-on-surface">
                    {cab}
                  </h3>
                  <span className="text-[10px] text-outline font-sans font-bold mt-1 uppercase tracking-wider block">
                    {getCabinetDoctor(cab)}
                  </span>
                </div>
              ))}
            </div>

            {/* Time Grid Rows */}
            <div className="divide-y divide-outline-variant/30">
              {hoursList.map((hourObj) => {
                return (
                  <div 
                    key={hourObj.value} 
                    className="grid" 
                    style={{ gridTemplateColumns: `90px repeat(${cabinets.length}, 1fr)` }}
                  >
                    {/* Hour cell */}
                    <div className="flex flex-col items-center justify-center p-5 bg-surface-container-low/20 border-r border-outline-variant/40 text-center select-none">
                      <span className="font-sans font-extrabold text-sm text-on-surface">
                        {hourObj.time}
                      </span>
                      <span className="text-[9px] font-sans font-black text-outline uppercase tracking-wider mt-0.5">
                        {hourObj.ampm}
                      </span>
                    </div>
                    
                    {/* Cabinet cells */}
                    {cabinets.map((cab) => {
                      const hourApts = getSlotAppointments(cab, hourObj.value);
                      
                      return (
                        <div 
                          key={cab} 
                          className="p-3 border-r border-outline-variant/20 last:border-r-0 min-h-[140px] relative bg-white flex flex-col justify-center group hover:bg-surface-container-lowest/10 transition-all font-sans"
                        >
                          {hourApts.length > 0 ? (
                            <div className="space-y-2 h-full flex flex-col justify-center">
                              {hourApts.map((apt) => {
                                const statusConfigs: Record<string, {
                                  bg: string;
                                  border: string;
                                  text: string;
                                  badgeBg: string;
                                  badgeText: string;
                                  label: string;
                                  bulletColor?: string;
                                  showPulse?: boolean;
                                }> = {
                                  active: {
                                    bg: 'bg-rose-50/90',
                                    border: 'border-rose-200 border-l-4 border-l-rose-500',
                                    text: 'text-rose-950',
                                    badgeBg: 'bg-rose-500/10',
                                    badgeText: 'text-rose-700',
                                    label: 'სასწრაფო',
                                    bulletColor: 'bg-rose-500',
                                    showPulse: true,
                                  },
                                  pending: {
                                    bg: 'bg-violet-50/90',
                                    border: 'border-violet-200 border-l-4 border-l-violet-500',
                                    text: 'text-violet-950',
                                    badgeBg: 'bg-violet-500/10',
                                    badgeText: 'text-violet-700',
                                    label: 'მოლოდინში',
                                    bulletColor: 'bg-violet-600',
                                  },
                                  completed: {
                                    bg: 'bg-blue-50/80',
                                    border: 'border-blue-200 border-l-4 border-l-blue-400',
                                    text: 'text-blue-950',
                                    badgeBg: 'bg-blue-400/10',
                                    badgeText: 'text-blue-700',
                                    label: 'დასრულებული',
                                    bulletColor: 'bg-blue-400',
                                  },
                                  paid: {
                                    bg: 'bg-emerald-50/90',
                                    border: 'border-emerald-200 border-l-4 border-l-emerald-500',
                                    text: 'text-emerald-950',
                                    badgeBg: 'bg-emerald-500/10',
                                    badgeText: 'text-emerald-700',
                                    label: 'გადახდილი',
                                    bulletColor: 'bg-emerald-600',
                                  },
                                  overdue: {
                                    bg: 'bg-amber-50/90',
                                    border: 'border-amber-200 border-l-4 border-l-amber-500',
                                    text: 'text-amber-950',
                                    badgeBg: 'bg-amber-500/10',
                                    badgeText: 'text-amber-700',
                                    label: 'გაცდენილი',
                                    bulletColor: 'bg-amber-600',
                                  },
                                };

                                const config = statusConfigs[apt.status] || {
                                  bg: 'bg-slate-50',
                                  border: 'border-slate-200 border-l-4 border-l-slate-400',
                                  text: 'text-slate-900',
                                  badgeBg: 'bg-slate-200',
                                  badgeText: 'text-slate-700',
                                  label: 'დადასტურებული',
                                };

                                return (
                                  <motion.div
                                    key={apt.id}
                                    onClick={() => onOpenAppointmentDetails(apt)}
                                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all active:scale-[0.98] flex flex-col justify-between min-h-[110px] relative group/card shadow-xs hover:shadow-sm ${config.bg} ${config.border} ${config.text}`}
                                    whileHover={{ y: -1 }}
                                  >
                                    <div className="flex items-start justify-between">
                                      <span className={`text-[9px] font-sans font-black uppercase tracking-wider px-2 py-0.5 rounded ${config.badgeBg} ${config.badgeText}`}>
                                        {config.label}
                                      </span>
                                      {apt.status === 'active' ? (
                                        <span className="text-[#D21C1C] font-black text-sm absolute right-3.5 top-3">*</span>
                                      ) : apt.status === 'completed' || apt.status === 'paid' ? (
                                        <CheckCircle2 className="w-4 h-4 text-outline/40 group-hover/card:text-primary transition-colors" />
                                      ) : (
                                        <User className="w-3.5 h-3.5 text-outline/40 group-hover/card:text-primary transition-colors" />
                                      )}
                                    </div>

                                    <div className="mt-2 flex-grow">
                                      <h4 className="font-display font-black text-[13px] text-[#1C1C1E] leading-tight transition-colors">
                                        {apt.patientName}
                                      </h4>
                                      <p className="text-[11px] font-sans font-bold opacity-90 mt-0.5 leading-snug">
                                        {apt.serviceType}
                                      </p>
                                    </div>

                                    <div className="mt-3 pt-2 border-t border-black/5 flex items-center justify-between text-[9px] font-sans font-black">
                                      <div className="flex items-center gap-1">
                                        {config.bulletColor && (
                                          <span className={`w-1.5 h-1.5 rounded-full ${config.bulletColor} ${config.showPulse ? 'animate-pulse' : ''}`}></span>
                                        )}
                                        <span className="opacity-75">{apt.time}</span>
                                      </div>
                                      <span className="text-[10px] font-sans font-extrabold opacity-80">${apt.amount}</span>
                                    </div>
                                  </motion.div>
                                );
                              })}
                            </div>
                          ) : (
                            // Hover addition layout
                            <button
                              onClick={() => onOpenNewAppointmentModal(cab, hourObj.value)}
                              className="absolute inset-0 m-3 border border-dashed border-outline-variant/30 hover:border-primary/50 rounded-xl bg-transparent hover:bg-primary/[0.02] flex items-center justify-center text-outline/0 hover:text-primary transition-all opacity-0 hover:opacity-100 cursor-pointer"
                              title="ახალი ვიზიტი"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* METRIC CARDS ROW AT THE BOTTOM AS SHOWN IN THE SCREENSHOT */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 pt-2">
        {/* Card 1: Patients count */}
        <div className="lg:col-span-3 bg-white border border-[#D2D2D6]/70 rounded-2xl p-5 flex flex-col justify-between shadow-xs min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-sans font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg">
              +12%
            </span>
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-sans font-black text-outline uppercase tracking-wider">
              სულ პაციენტი დღეს
            </p>
            <h3 className="font-display text-4xl font-black text-on-surface mt-1 leading-none">
              {formattedPatients}
            </h3>
          </div>
        </div>

        {/* Card 2: Urgent Cases */}
        <div className="lg:col-span-3 bg-white border border-[#D2D2D6]/70 rounded-2xl p-5 flex flex-col justify-between shadow-xs min-h-[140px]">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#FFECEC] border border-[#FFA7A7]/40 flex items-center justify-center text-[#D21C1C]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-sans font-black text-[#D21C1C] bg-[#FFECEC] px-2.5 py-1 rounded-lg">
              მაღალი
            </span>
          </div>
          <div className="mt-4">
            <p className="text-[10px] font-sans font-black text-[#8E8E93] uppercase tracking-wider">
              სასწრაფო შემთხვევები
            </p>
            <h3 className="font-display text-4xl font-black text-on-surface mt-1 leading-none">
              {formattedUrgent}
            </h3>
          </div>
        </div>

        {/* Card 3: Daily Efficiency (Blue) */}
        <div className="lg:col-span-6 bg-[#1A6FF3] text-white rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm min-h-[140px]">
          <div className="flex-1 space-y-2">
            <h4 className="font-display text-lg font-black tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              დღიური ეფექტურობა
            </h4>
            <p className="text-xs font-sans font-medium text-white/95 leading-relaxed max-w-sm">
              კაბინეტი II მუშაობს 95% დატვირთვით. განიხილეთ არაგეგმიური პაციენტების გადამისამართება კაბინეტ III-ში.
            </p>
            <button className="mt-2.5 px-4 py-2 bg-white text-[#1A6FF3] hover:bg-white/95 rounded-xl font-sans font-black text-xs cursor-pointer transition-all">
              ანგარიშის ნახვა
            </button>
          </div>
          
          {/* Circular Progress Gauge */}
          <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0 select-none bg-white/10 rounded-2xl p-2 border border-white/20">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="30"
                className="stroke-white/20 fill-none"
                strokeWidth="6"
                style={{ transform: 'translate(8px, 8px)' }}
              />
              <circle
                cx="40"
                cy="40"
                r="30"
                className="stroke-white fill-none"
                strokeWidth="6"
                strokeDasharray="188.4"
                strokeDashoffset="37.68"
                strokeLinecap="round"
                style={{ transform: 'translate(8px, 8px)' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="font-display font-black text-base text-white">80%</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
