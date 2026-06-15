import React, { useState } from 'react';
import { 
  BriefcaseMedical, 
  Star, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Bell, 
  User, 
  Layers, 
  RefreshCw,
  Mail,
  Award,
  ChevronDown,
  UserPlus,
  X,
  Sparkles,
  Phone,
  Fingerprint
} from 'lucide-react';
import { Doctor, ShiftMatrix, Appointment } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface DoctorsViewProps {
  doctors: Doctor[];
  appointments: Appointment[];
  shifts: ShiftMatrix[];
  shiftChangesLogs: { id: string; text: string; subtext: string }[];
  onAddDoctor?: (doctor: Doctor) => void;
}

export default function DoctorsView({ doctors, appointments, shifts, shiftChangesLogs, onAddDoctor }: DoctorsViewProps) {
  const [selectedDoctorName, setSelectedDoctorName] = useState<string>('ნინო აბაშიძე');
  const [activeTab, setActiveTab2] = useState<'schedule' | 'matrix'>('schedule');

  // Modal State for adding doctors
  const [showAddDoctorModal, setShowAddDoctorModal] = useState<boolean>(false);
  const [newDocName, setNewDocName] = useState<string>('');
  const [newDocRole, setNewDocRole] = useState<string>('თერაპევტი დამოუკიდებელი');
  const [newDocExperience, setNewDocExperience] = useState<number>(5);
  const [newDocRating, setNewDocRating] = useState<number>(4.9);
  const [newDocPhone, setNewDocPhone] = useState<string>('');
  const [newDocPersonalId, setNewDocPersonalId] = useState<string>('');
  
  const PRESET_AVATARS = [
    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=256&q=80',
    'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=256&q=80',
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=256&q=80',
    'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=256&q=80'
  ];
  const [newDocAvatar, setNewDocAvatar] = useState<string>(PRESET_AVATARS[0]);

  const handleAddNewDoctorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    const createdDoc: Doctor = {
      name: newDocName.trim(),
      role: newDocRole,
      rating: newDocRating,
      experience: Number(newDocExperience),
      active: true,
      avatar: newDocAvatar,
      phone: newDocPhone.trim() || undefined,
      personalId: newDocPersonalId.trim() || undefined
    };

    if (onAddDoctor) {
      onAddDoctor(createdDoc);
    }

    // Auto select newly added doctor
    setSelectedDoctorName(createdDoc.name);

    // Reset state & close
    setNewDocName('');
    setNewDocRole('თერაპევტი დამოუკიდებელი');
    setNewDocExperience(5);
    setNewDocRating(4.9);
    setNewDocPhone('');
    setNewDocPersonalId('');
    setNewDocAvatar(PRESET_AVATARS[0]);
    setShowAddDoctorModal(false);
  };

  // Load the current selected doctor's profile info
  const selectedDoctor = doctors.find(d => d.name === selectedDoctorName) || doctors[3] || doctors[0];

  // Load doctor availability shift matrix
  const [localShifts, setLocalShifts] = useState<ShiftMatrix[]>(shifts);

  const activeDocShift = localShifts.find(s => s.doctorName === selectedDoctorName) || {
    doctorName: selectedDoctorName,
    role: selectedDoctor.role,
    avatar: selectedDoctor.avatar,
    schedule: { ორშ: true, სამ: true, ოთხ: false, ხუთ: true, პარ: true, შაბ: false }
  };

  const handleToggleScheduleDay = (day: 'ორშ' | 'სამ' | 'ოთხ' | 'ხუთ' | 'პარ' | 'შაბ') => {
    setLocalShifts(prev => prev.map(s => {
      if (s.doctorName === selectedDoctorName) {
        return {
          ...s,
          schedule: {
            ...s.schedule,
            [day]: !s.schedule[day]
          }
        };
      }
      return s;
    }));
  };

  const getTomorrowString = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Find appointments where doctorName is active doctor and date matches (tomorrow is doctor's active day) or fallback to general Doctor Appointments!
  const doctorAppointments = appointments.filter(apt => {
    // Return appointments matching the general doctor name but mapping name cleanups
    const matchN = apt.doctorName.includes(selectedDoctorName) || 
                   (selectedDoctorName === 'ნინო აბაშიძე' ? (apt.doctorName === 'ნინო აბაშიძე' || apt.doctorName === 'დოქტორი ნინო') : false);
    return matchN && apt.date === getTomorrowString();
  });

  // Fallback to general list if specific date is empty (e.g. for Sarah Jenkins or Michael Chen)
  const renderAppointments = doctorAppointments.length > 0 
    ? doctorAppointments 
    : appointments.filter(apt => apt.doctorName.toLowerCase().includes(selectedDoctor.name.toLowerCase().replace('დრ. ', '').replace('დოქტორ ', '')));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none flex items-center gap-2.5">
            ექიმების მართვა
          </h2>
          <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
            სპეციალისტთა კვალიფიკაციები, პაციენტებთან ვიზიტები და ყოველკვირეული განრიგები.
          </p>
        </div>

        {/* Dynamic Doctor switching Dropdown with ADD DOCTOR button */}
        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setShowAddDoctorModal(true)}
            className="px-4 py-2.5 bg-primary hover:bg-primary-hover active:scale-95 text-on-primary rounded-xl font-sans font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm shadow-primary/10 transition-all select-none"
          >
            <UserPlus className="w-4 h-4 stroke-[2.5]" />
            <span>ექიმის დამატება</span>
          </button>

          <div className="relative">
            <select 
              value={selectedDoctorName}
              onChange={(e) => setSelectedDoctorName(e.target.value)}
              className="bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-xs font-sans font-bold text-on-surface outline-none cursor-pointer focus:ring-1 focus:ring-primary inline-flex items-center gap-2 select-none"
            >
              {doctors.map(d => (
                <option key={d.name} value={d.name}>
                  {d.name} ({d.role.split(' ')[0]})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* LEFT CARD - ACTIVE SELECTED DOCTOR PROFILE DETAILS */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col items-center text-center pb-6 border-b border-outline-variant/30">
            <img 
              src={selectedDoctor.avatar} 
              alt={selectedDoctor.name} 
              className="w-24 h-24 rounded-full object-cover border-4 border-primary-fixed shadow-md pointer-events-none mb-4"
            />
            <h3 className="font-display text-2xl font-black text-on-surface leading-tight">
              {selectedDoctor.name}
            </h3>
            <p className="font-sans text-xs font-bold text-primary mt-1.5 bg-primary-fixed/30 px-3 py-1 rounded-full border border-primary/10">
              {selectedDoctor.role}
            </p>

            {/* Quick stats elements */}
            <div className="flex gap-4 mt-5 w-full justify-center">
              <div className="bg-surface-container-low px-4 py-2 rounded-xl text-center flex-1 border border-outline-variant/30">
                <div className="flex items-center justify-center gap-0.5 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span className="font-display text-xs font-extrabold">{selectedDoctor.rating}</span>
                </div>
                <span className="text-[9px] font-sans font-bold text-outline uppercase tracking-wider mt-1 block">რეიტინგი</span>
              </div>
              <div className="bg-surface-container-low px-4 py-2 rounded-xl text-center flex-1 border border-outline-variant/30">
                <p className="font-display text-xs font-extrabold text-on-surface">{selectedDoctor.experience} წელი</p>
                <span className="text-[9px] font-sans font-bold text-outline uppercase tracking-wider mt-1 block">გამოცდილება</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xs font-black text-on-surface uppercase tracking-wider">კონტაქტი & სამუშაო</h4>
            <div className="space-y-3 font-sans text-xs">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-outline" />
                <span className="font-semibold text-on-surface-variant">
                  {selectedDoctor.name.toLowerCase().replace('დრ. ', '').replace(' ', '.') + '@citydental.ge'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-outline" />
                <span className="font-semibold text-on-surface-variant">
                  {selectedDoctor.phone || '599 12 34 56'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Fingerprint className="w-4 h-4 text-outline" />
                <span className="font-semibold text-on-surface-variant">
                  პირადი №: {selectedDoctor.personalId || '01019023456'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-4 h-4 text-outline" />
                <span className="font-semibold text-on-surface-variant">{selectedDoctor.role}</span>
              </div>
              <div className="flex items-center gap-3">
                <BriefcaseMedical className="w-4 h-4 text-outline" />
                <span className="font-semibold text-on-surface-variant">ლეონიძის/გორგასლის კაბინეტი I</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CARD - DETAILED SCHEDULE & AVAILABILITY MATRIX */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden shadow-sm">
            
            {/* Inner navigation controls tab bar */}
            <div className="p-4 bg-surface-container-low border-b border-outline-variant/35 flex items-center justify-between">
              <div className="flex bg-white p-1 rounded-xl border border-outline-variant/30">
                <button 
                  onClick={() => setActiveTab2('schedule')}
                  className={`px-4 py-2 text-xs font-sans font-black rounded-lg cursor-pointer transition-all ${
                    activeTab === 'schedule' 
                      ? 'bg-primary text-on-primary shadow-sm' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  დღევანდელი განრიგი
                </button>
                <button 
                  onClick={() => setActiveTab2('matrix')}
                  className={`px-4 py-2 text-xs font-sans font-black rounded-lg cursor-pointer transition-all ${
                    activeTab === 'matrix' 
                      ? 'bg-primary text-on-primary shadow-sm' 
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  ხელმისაწვდომობის მატრიცა
                </button>
              </div>

              {activeTab === 'schedule' && (
                <div className="flex items-center gap-1.5 text-xs font-sans font-extrabold text-on-surface-variant">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>24 მაისი, 2024</span>
                </div>
              )}
            </div>

            <div className="p-6">
              {/* TAB 1: Doctor schedule timeline blocks */}
              {activeTab === 'schedule' && (
                <div className="space-y-4">
                  {renderAppointments.length > 0 ? (
                    renderAppointments.map((apt) => {
                      const isBreak = apt.patientName === 'შესვენება';
                      const isEmergency = apt.note?.toLowerCase().includes('სასწრაფო') || apt.status === 'active';
                      return (
                        <div 
                          key={apt.id}
                          className={`flex flex-col sm:flex-row sm:items-center gap-3 p-4 rounded-xl border text-left transition-all ${
                            isBreak 
                              ? 'bg-surface-container border-outline-variant/30 opacity-70'
                              : isEmergency 
                              ? 'bg-error-container/20 border-error/30 hover:border-error'
                              : 'bg-white border-outline-variant/40 hover:border-primary/40'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 sm:w-36 min-w-max">
                            <Clock className="w-4 h-4 text-primary" />
                            <span className="font-sans font-black text-xs text-primary bg-primary-fixed/30 px-3 py-1 rounded">
                              {apt.duration}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="font-display font-black text-sm text-on-surface">
                              {apt.patientName}
                            </h4>
                            <p className="text-[11px] font-sans font-bold text-on-surface-variant mt-0.5">
                              {isBreak ? 'ლანჩი / პერსონალური შესვენება' : `პროცედურა • ${apt.serviceType}`}
                            </p>
                          </div>

                          <div className="sm:text-right flex items-center justify-between sm:justify-start gap-3 mt-3 sm:mt-0">
                            {isEmergency && (
                              <span className="px-2 py-0.5 bg-error text-on-secondary-container font-sans font-bold text-[10px] rounded border border-error/20">
                                გადაუდებალი
                              </span>
                            )}
                            {!isBreak && (
                              <span className="font-sans font-extrabold text-xs text-on-surface bg-surface-container px-2.5 py-1 rounded-full uppercase">
                                {apt.cabinet}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-12 text-xs font-sans text-outline italic">
                      დღევანდელი ვიზიტები არ არის დაგეგმილი
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Availability Switch Matrix with checkboxes */}
              {activeTab === 'matrix' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="font-display text-base font-black text-on-surface">ცვლების რედაქტირება</h4>
                    <p className="font-sans text-xs text-on-surface-variant font-semibold mt-1">
                      მონიშნეთ დღეები, რომლებშიც ექიმი ხელმისაწვდომია პაციენტთა ჩასაწერად.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-6 gap-3.5 pt-2">
                    {(Object.keys(activeDocShift.schedule) as Array<'ორშ' | 'სამ' | 'ოთხ' | 'ხუთ' | 'პარ' | 'შაბ'>).map((day) => {
                      const isAvailable = activeDocShift.schedule[day];
                      return (
                        <button
                          key={day}
                          onClick={() => handleToggleScheduleDay(day)}
                          className={`p-4 rounded-xl border text-center font-sans font-bold text-xs flex flex-col items-center justify-center gap-3 transition-all cursor-pointer active:scale-95 select-none ${
                            isAvailable 
                              ? 'bg-secondary-container/20 border-secondary text-secondary font-black shadow-sm'
                              : 'bg-surface-container-low border-outline-variant text-outline hover:border-outline'
                          }`}
                        >
                          <span className="uppercase text-[11px] tracking-wider">{day}</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${isAvailable ? 'bg-secondary' : 'bg-outline/40'}`}></span>
                          <span className="text-[10px] font-medium">{isAvailable ? 'აქტიური' : 'უქმე'}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-4 bg-primary-fixed/20 text-on-primary-fixed border border-primary/10 rounded-xl text-xs font-sans font-bold flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>ცვლილებები ავტომატურად შეინახება ERP სისტემაში.</span>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RECENT SHIFT MANAGEMENT LOGS AREA */}
          <div className="bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 hover:shadow-sm transition-all">
            <h4 className="font-display text-base font-black text-on-surface flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-primary" />
              ბოლო ცვლილებები და აქტივობა
            </h4>
            <p className="font-sans text-xs text-on-surface-variant mt-1.5 font-semibold">
              ცვლების გაცვლისა და ადმინისტრაციული მოთხოვნების ჟურნალი.
            </p>

            <div className="space-y-3 mt-4 divide-y divide-outline-variant/30">
              {shiftChangesLogs.map((log) => (
                <div key={log.id} className="pt-3 first:pt-0 flex items-start gap-3 justify-between">
                  <div>
                    <p className="font-sans font-bold text-xs text-on-surface">
                      {log.text}
                    </p>
                    <p className="text-[10px] font-sans font-bold text-outline mt-0.5">
                      {log.subtext}
                    </p>
                  </div>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5"></span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ADD DOCTOR MODAL OVERLAY */}
      <AnimatePresence>
        {showAddDoctorModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="bg-white border border-slate-200 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <UserPlus className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base text-on-surface leading-none">
                      ახალი ექიმის დამატება
                    </h3>
                    <p className="text-[11px] font-sans font-bold text-on-surface-variant mt-1.5 uppercase tracking-wide">
                      კადრების მართვის პანელი
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddDoctorModal(false)}
                  className="w-8 h-8 rounded-lg text-outline hover:text-on-surface hover:bg-slate-100 flex items-center justify-center cursor-pointer transition-all"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddNewDoctorSubmit} className="p-6 space-y-4 flex-1">
                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-on-surface-variant">
                    სახელი და გვარი
                  </label>
                  <input
                    type="text"
                    required
                    value={newDocName}
                    onChange={(e) => setNewDocName(e.target.value)}
                    placeholder="მაგ: დრ. ხათუნა ნოზაძე"
                    className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-sans font-bold text-on-surface-variant">
                    სპეციალობა (როლი)
                  </label>
                  <select
                    value={newDocRole}
                    onChange={(e) => setNewDocRole(e.target.value)}
                    className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none cursor-pointer transition-all"
                  >
                    <option value="თერაპევტი დამოუკიდებელი">თერაპევტი</option>
                    <option value="ორთოდონტი სპეციალისტი">ორთოდონტი</option>
                    <option value="ყბა-სახის ქირურგი">ყბა-სახის ქირურგი</option>
                    <option value="ბავშვთა სტომატოლოგი">ბავშვთა სტომატოლოგი</option>
                    <option value="ორთოპედი სპეციალისტი">ორთოპედი</option>
                    <option value="იმპლანტოლოგი">იმპლანტოლოგი</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-sans font-bold text-on-surface-variant">
                      მობილურის ნომერი
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="მაგ: 599 12 34 56"
                      value={newDocPhone}
                      onChange={(e) => setNewDocPhone(e.target.value)}
                      className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-sans font-bold text-on-surface-variant">
                      პირადი ნომერი (11 ციფრი)
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={11}
                      pattern="[0-9]{11}"
                      placeholder="მაგ: 01024056789"
                      value={newDocPersonalId}
                      onChange={(e) => setNewDocPersonalId(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-sans font-bold text-on-surface-variant">
                      გამოცდილება (წელი)
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={40}
                      value={newDocExperience}
                      onChange={(e) => setNewDocExperience(Number(e.target.value))}
                      className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-sans font-bold text-on-surface-variant">
                      რეიტინგი (სკალა 1-5)
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      max={5}
                      step={0.1}
                      value={newDocRating}
                      onChange={(e) => setNewDocRating(Number(e.target.value))}
                      className="w-full text-xs font-sans font-semibold px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-primary focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-sans font-bold text-on-surface-variant block">
                    აირჩიეთ პროფილის ავატარი
                  </label>
                  <div className="flex gap-4 items-center">
                    {PRESET_AVATARS.map((url, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setNewDocAvatar(url)}
                        className={`w-14 h-14 rounded-full overflow-hidden border-3 cursor-pointer transition-all ${
                          newDocAvatar === url 
                            ? 'border-primary scale-110 shadow-md ring-2 ring-primary/20' 
                            : 'border-slate-200 opacity-60 hover:opacity-100 hover:scale-105'
                        }`}
                      >
                        <img src={url} alt={`Avatar Preset ${i + 1}`} className="w-full h-full object-cover pointer-events-none" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit action */}
                <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowAddDoctorModal(false)}
                    className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl font-sans font-bold text-xs cursor-pointer text-slate-500 transition-all select-none"
                  >
                    გაუქმება
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-primary hover:bg-primary-hover active:scale-95 text-on-primary rounded-xl font-sans font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm shadow-primary/15 transition-all select-none"
                  >
                    <Sparkles className="w-4 h-4" />
                    ექიმის შენახვა
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
