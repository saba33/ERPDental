import React, { useState, useEffect } from 'react';
import { Appointment, Doctor } from '../types';
import { 
  X, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  CreditCard, 
  BriefcaseMedical, 
  Building,
  Activity,
  Trash2,
  AlertTriangle,
  Bookmark
} from 'lucide-react';
import { motion } from 'motion/react';

interface AppointmentModalProps {
  appointment: Appointment | null; // If null, we are in CREATE mode. If provided, we are in DETAIL/EDIT mode.
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
  onDelete?: (id: string) => void;
  doctors: Doctor[];
  defaultCabinet?: string;
  defaultTime?: string;
  appointments: Appointment[];
}

export default function AppointmentModal({
  appointment,
  onClose,
  onSave,
  onDelete,
  doctors,
  defaultCabinet,
  defaultTime,
  appointments
}: AppointmentModalProps) {
  const isEdit = !!appointment;

  const getTodayString = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Form Fields
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientPersonalId, setPatientPersonalId] = useState('');
  const [patientAge, setPatientAge] = useState(30);
  const [patientGender, setPatientGender] = useState<'female' | 'male'>('female');
  const [serviceType, setServiceType] = useState('გეგმიური შემოწმება');
  const [doctorName, setDoctorName] = useState('დოქტორი არის თორნი');
  const [cabinet, setCabinet] = useState('კაბინეტი I');
  const [branch, setBranch] = useState<'leonidze' | 'gorgasli'>('leonidze');
  const [time, setTime] = useState('10:00');
  const [date, setDate] = useState(() => getTodayString());
  const [amount, setAmount] = useState(150);
  const [status, setStatus] = useState<'paid' | 'pending' | 'overdue' | 'active' | 'completed'>('pending');
  const [note, setNote] = useState('');

  // Conflict validation: check if an appointment already exists at this date/time/cabinet/branch
  const isConflict = appointments?.some(apt => 
    apt.date === date &&
    apt.time === time &&
    apt.cabinet === cabinet &&
    apt.branch === branch &&
    (!isEdit || apt.id !== appointment?.id)
  );

  // Service amounts mapping
  const serviceAmounts: { [key: string]: number } = {
    'გეგმიური შემოწმება': 100,
    'კბილების გათეთრება': 450,
    'არხის მკურნალობა (მწვავე პულპიტი)': 600,
    'არხების მკურნალობა': 480,
    'ბრეკეტების კორექცია': 180,
    'კონსულტაცია': 80,
    'კბილის ექსტრაქცია': 320,
    'პროფესიული ჰიგიენა': 150
  };

  useEffect(() => {
    if (appointment) {
      setPatientName(appointment.patientName);
      setPatientPhone(appointment.patientPhone);
      setPatientPersonalId(appointment.patientPersonalId);
      setPatientAge(appointment.patientAge);
      setPatientGender(appointment.patientGender);
      setServiceType(appointment.serviceType);
      setDoctorName(appointment.doctorName);
      setCabinet(appointment.cabinet);
      setBranch(appointment.branch);
      setTime(appointment.time);
      setDate(appointment.date);
      setAmount(appointment.amount);
      setStatus(appointment.status);
      setNote(appointment.note || '');
    } else {
      // Set defaults for creation
      setPatientName('');
      setPatientPhone('');
      setPatientPersonalId('');
      setPatientAge(32);
      setPatientGender('female');
      setServiceType('გეგმიური შემოწმება');
      setDoctorName(doctors[4]?.name || doctors[0]?.name || 'დოქტორი არის თორნი');
      setCabinet(defaultCabinet || 'კაბინეტი I');
      const initialBranch = (defaultCabinet === 'კაბინეტი IV' || defaultCabinet === 'კაბინეტი V') 
        ? 'gorgasli' 
        : 'leonidze';
      setBranch(initialBranch);
      setTime(defaultTime || '10:00');
      setDate(getTodayString());
      setAmount(150);
      setStatus('pending');
      setNote('');
    }
  }, [appointment, defaultCabinet, defaultTime, doctors]);

  const handleServiceChange = (val: string) => {
    setServiceType(val);
    if (serviceAmounts[val]) {
      setAmount(serviceAmounts[val]);
    }
  };

  const handleBranchChange = (newBranch: 'leonidze' | 'gorgasli') => {
    setBranch(newBranch);
    if (newBranch === 'leonidze' && (cabinet === 'კაბინეტი IV' || cabinet === 'კაბინეტი V')) {
      setCabinet('კაბინეტი I');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    if (isConflict) return;

    const savedApt: Appointment = {
      id: appointment?.id || `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName,
      patientInitials: patientName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'P',
      patientPhone,
      patientPersonalId,
      patientAge,
      patientGender,
      serviceType,
      doctorName,
      cabinet,
      branch,
      time,
      duration: `${time} - ${parseInt(time.split(':')[0]) + 1}:00`,
      date,
      amount,
      status,
      note
    };

    onSave(savedApt);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-55">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-outline-variant"
      >
        {/* Header container */}
        <div className="p-5 border-b border-outline-variant/35 flex items-center justify-between bg-surface-container-low">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-primary" />
            <h3 className="font-display font-black text-lg text-on-surface">
              {isEdit ? 'ვიზიტის დეტალების მართვა' : 'ახალი ვიზიტის დაჯავშნა'}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary p-1.5 rounded-full hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto font-sans text-xs">
          
          {/* Patient Details section */}
          <div className="space-y-3">
            <h4 className="font-display font-black text-on-surface uppercase text-[10.5px] tracking-wider border-b border-outline-variant/20 pb-1">პაციენტის მონაცემები</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">სრული სახელი</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                  <input 
                    type="text" 
                    required 
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="პაციენტის სახელი"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">ტელეფონი</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                  <input 
                    type="text" 
                    required 
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+995"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label className="block text-[10px] font-black text-outline uppercase mb-1">პირადი ID</label>
                <input 
                  type="text" 
                  value={patientPersonalId}
                  onChange={(e) => setPatientPersonalId(e.target.value)}
                  placeholder="სახელმწიფო პირადი ID"
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">ასაკი</label>
                <input 
                  type="number" 
                  value={patientAge}
                  onChange={(e) => setPatientAge(Math.max(1, parseInt(e.target.value) || 30))}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Appointment Clinical Properties */}
          <div className="space-y-3">
            <h4 className="font-display font-black text-on-surface uppercase text-[10.5px] tracking-wider border-b border-outline-variant/20 pb-1">პროცედურა & დანიშვნა</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">სტომატოლოგიური სერვისი</label>
                <select 
                  value={serviceType}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  <option value="გეგმიური შემოწმება">გეგმიური შემოწმება</option>
                  <option value="კბილების გათეთრება">კბილების გათეთრება</option>
                  <option value="არხის მკურნალობა (მწვავე პულპიტი)">არხის მკურნალობა (მწვავე პულპიტი)</option>
                  <option value="არხების მკურნალობა">არხების მკურნალობა</option>
                  <option value="ბრეკეტების კორექცია">ბრეკეტების კორექცია</option>
                  <option value="კონსულტაცია">კონსულტაცია</option>
                  <option value="კბილის ექსტრაქცია">კბილის ექსტრაქცია</option>
                  <option value="პროფესიული ჰიგიენა">პროფესიული ჰიგიენა</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">მკურნალი ექიმი</label>
                <select 
                  value={doctorName}
                  onChange={(e) => setDoctorName(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2.5 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  {doctors.map(d => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">კაბინეტი</label>
                <select 
                  value={cabinet}
                  onChange={(e) => setCabinet(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  <option value="კაბინეტი I">კაბინეტი I</option>
                  <option value="კაბინეტი II">კაბინეტი II</option>
                  <option value="კაბინეტი III">კაბინეტი III</option>
                  {branch === 'gorgasli' && (
                    <>
                      <option value="კაბინეტი IV">კაბინეტი IV</option>
                      <option value="კაბინეტი V">კაბინეტი V</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">კლინიკის ფილიალი</label>
                <select 
                  value={branch}
                  onChange={(e) => handleBranchChange(e.target.value as any)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  <option value="leonidze">ლეონიძის ქ.</option>
                  <option value="gorgasli">გორგასლის ქ.</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">ვიზიტის თარიღი</label>
                <input 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none focus:border-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">დრო</label>
                <select 
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-2 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  <option value="08:00">08:00 AM</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">13:00 PM</option>
                  <option value="14:00">14:00 PM</option>
                  <option value="14:30">14:30 PM</option>
                  <option value="15:00">15:00 PM</option>
                  <option value="16:00">16:00 PM</option>
                  <option value="17:00">17:00 PM</option>
                  <option value="18:00">18:00 PM</option>
                  <option value="19:00">19:00 PM</option>
                  <option value="20:00">20:00 PM</option>
                  <option value="21:00">21:00 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">სტატუსი</label>
                <select 
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer focus:border-primary"
                >
                  <option value="pending">მოლოდინში / დაგეგმილი</option>
                  <option value="active">სასწრაფო / მიმდინარე</option>
                  <option value="completed">მოსული და დასრულებული</option>
                  <option value="paid">გადახდილი</option>
                  <option value="overdue">ვადაგადაცილებული</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black text-outline uppercase mb-1">მოსალოდნელი თანხა ($)</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-outline" />
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl pl-9 pr-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Extra Notes */}
          <div>
            <label className="block text-[10px] font-black text-outline uppercase mb-1">კლინიკური შენიშვნა</label>
            <textarea 
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="მაგალითად: პაციენტს აქვს ალერგია პენიცილინზე, ან საჭიროა წინასწარი კონსულტაცია..."
              rows={3}
              className="w-full bg-surface-container-low border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary resize-none"
            />
          </div>

          {/* Conflict Warning Alert Banner */}
          {isConflict && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-error-container/40 border border-error/35 rounded-xl flex items-start gap-2.5"
            >
              <AlertTriangle className="w-4 h-4 text-error shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-error text-[11px]">დაჯავშნის კონფლიქტი</p>
                <p className="text-[10.5px] text-on-error-container font-medium mt-0.5 leading-snug">
                  ამ დროს კაბინეტი უკვე დაკავებულია, შეცვალეთ კაბინეტი ან ჩაწერეთ სხვა დროს
                </p>
              </div>
            </motion.div>
          )}

          {/* Action buttons */}
          <div className="pt-4 border-t border-outline-variant/30 flex gap-3">
            {isEdit && onDelete && (
              <button 
                type="button"
                onClick={() => onDelete(appointment.id)}
                className="px-4 py-2.5 rounded-xl border border-error/50 hover:bg-error-container/20 text-error font-sans font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-95"
              >
                <Trash2 className="w-4 h-4" />
                <span>წაშლა</span>
              </button>
            )}

            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-xl border border-outline hover:bg-surface-container text-on-surface font-sans font-bold text-xs cursor-pointer transition-colors"
            >
              გაუქმება
            </button>

            <button 
              type="submit"
              disabled={isConflict}
              className={`flex-1 px-4 py-2.5 rounded-xl text-on-primary font-sans font-black text-xs transition-colors shadow-sm ${
                isConflict 
                  ? 'bg-outline/40 text-on-surface-variant/50 cursor-not-allowed opacity-50' 
                  : 'bg-primary hover:bg-primary-hover cursor-pointer active:scale-95'
              }`}
            >
              {isEdit ? 'ცვლილების შენახვა' : 'ვიზიტის დადასტურება'}
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
