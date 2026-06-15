import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  FileText, 
  Download, 
  History, 
  Upload, 
  CheckCircle, 
  Phone, 
  Mail, 
  CreditCard,
  Eye,
  Trash2,
  CalendarDays,
  FileCheck,
  Building,
  UserPlus
} from 'lucide-react';
import { Appointment } from '../types';
import { motion } from 'motion/react';

interface PatientProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  personalId: string;
  age: number;
  gender: 'female' | 'male';
  status: string;
  lastVisit: string;
  debt: number;
  attachments: { name: string; size: string; date: string }[];
  history: { date: string; title: string; doctor: string; status: 'completed' | 'pending' }[];
}

export default function PatientsView() {
  // Static database pool, with initial active focus on Eleanor Vance
  const [patients, setPatients] = useState<PatientProfile[]>([
    {
      id: 'DP-88291',
      name: 'ელეონორ ვენსი',
      email: 'e.vance@example.com',
      phone: '+1 (555) 012-3456',
      personalId: '01024098912',
      age: 38,
      gender: 'female',
      status: 'აქტიური მკურნალობა',
      lastVisit: '12 დღის წინ',
      debt: 145.00,
      attachments: [
        { name: 'ორთოპანტომოგრამა_V3.jpg', size: '4.2 MB', date: '12 ოქტ, 2023' },
        { name: 'სამკურნალო_გეგმა_2023.pdf', size: '1.8 MB', date: '15 სექ, 2023' }
      ],
      history: [
        { date: '24 ნოე, 2023', title: 'ბრეკეტების კორექცია', doctor: 'დოქტორ სარა ჯენკინსი', status: 'pending' },
        { date: '12 ოქტ, 2023', title: 'პროფესიული ჰიგიენა', doctor: 'ჯეიმს დალტონი', status: 'completed' },
        { date: '15 სექ, 2023', title: 'არხების მკურნალობა A2', doctor: 'დოქტორ მაიკლ ჩენი', status: 'completed' }
      ]
    },
    {
      id: 'DP-10204',
      name: 'გიორგი მახარაძე',
      email: 'g.makharadze@redberry.ge',
      phone: '599 12 34 56',
      personalId: '01024056789',
      age: 34,
      gender: 'male',
      status: 'გადაუდებელი სერვისი',
      lastVisit: 'დღეს',
      debt: 0.00,
      attachments: [
        { name: 'რენტგენი_დაზიანებული_კბილი.png', size: '3.1 MB', date: '24 მაის, 2024' }
      ],
      history: [
        { date: '24 მაის, 24', title: 'მწვავე ექსტრაქცია', doctor: 'ნინო აბაშიძე', status: 'completed' }
      ]
    },
    {
      id: 'DP-05991',
      name: 'მარიამ ბერიძე',
      email: 'mari.beridze@google.com',
      phone: '555 98 76 54',
      personalId: '01019087654',
      age: 28,
      gender: 'female',
      status: 'კონსულტაცია',
      lastVisit: 'გუშინ კლინიკაში',
      debt: 80.00,
      attachments: [],
      history: [
        { date: '23 მაის, 24', title: 'პროფესიული ჰიგიენა', doctor: 'ნინო აბაშიძე', status: 'completed' }
      ]
    },
    {
      id: 'DP-09228',
      name: 'ლევან კაპანაძე',
      email: 'levan.kapanadze@mail.ge',
      phone: '577 44 33 22',
      personalId: '01025012345',
      age: 52,
      gender: 'male',
      status: 'არხების ბლოკადა',
      lastVisit: '1 კვირის წინ',
      debt: 340.00,
      attachments: [
        { name: 'სტომატოლოგიური_რუქა.pdf', size: '2.5 MB', date: '10 მაის, 24' }
      ],
      history: [
        { date: '10 მაის, 24', title: 'ექტრაქცია და წმენდა', doctor: 'დოქტორ მაიკლ ჩენი', status: 'completed' }
      ]
    }
  ]);

  const [selectedPatientId, setSelectedPatientId] = useState<string>('DP-88291');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('');
  const [datePreset, setDatePreset] = useState<'all' | 'today' | 'yesterday' | 'custom'>('all');
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [showAddPatientModal, setShowAddPatientModal] = useState<boolean>(false);

  // New Patient Form fields
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientPhone, setNewPatientPhone] = useState('');
  const [newPatientEmail, setNewPatientEmail] = useState('');
  const [newPatientPersonalId, setNewPatientPersonalId] = useState('');
  const [newPatientAge, setNewPatientAge] = useState<number>(30);
  const [newPatientGender, setNewPatientGender] = useState<'female' | 'male'>('female');

  const selectedPatient = patients.find(p => p.id === selectedPatientId) || patients[0];

  const handlePatientClick = (id: string) => {
    setSelectedPatientId(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      // Simulate adding attachment to current patient
      const newFile = {
        name: files[0].name,
        size: `${(files[0].size / (1024 * 1024)).toFixed(1)} MB`,
        date: 'დღეს ბრაუზერიდან'
      };
      
      setPatients(prev => prev.map(p => {
        if (p.id === selectedPatient.id) {
          return {
            ...p,
            attachments: [...p.attachments, newFile]
          };
        }
        return p;
      }));
    }
  };

  const handleAddPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientName) return;

    const newPat: PatientProfile = {
      id: `DP-${Math.floor(10000 + Math.random() * 90000)}`,
      name: newPatientName,
      email: newPatientEmail || 'client@example.com',
      phone: newPatientPhone,
      personalId: newPatientPersonalId || '01000000000',
      age: newPatientAge,
      gender: newPatientGender,
      status: 'აქტიური',
      lastVisit: 'ახალი',
      debt: 0.00,
      attachments: [],
      history: []
    };

    setPatients(prev => [newPat, ...prev]);
    setSelectedPatientId(newPat.id);
    setShowAddPatientModal(false);

    // Reset fields
    setNewPatientName('');
    setNewPatientPhone('');
    setNewPatientEmail('');
    setNewPatientPersonalId('');
    setNewPatientAge(30);
  };

  // Helper to match Georgian dates with calendar YYYY-MM-DD input
  const isSameDate = (geoDateStr: string, filterDateStr: string): boolean => {
    try {
      if (!geoDateStr || !filterDateStr) return false;
      const parts = filterDateStr.split('-');
      if (parts.length !== 3) return false;
      const fYear = parts[0];
      const fMonth = parseInt(parts[1], 10);
      const fDay = parseInt(parts[2], 10).toString();
      
      const cleaned = geoDateStr.replace(',', '').trim();
      const gParts = cleaned.split(/\s+/);
      if (gParts.length < 2) return false;
      
      const gDay = gParts[0];
      const gMonthStr = gParts[1].toLowerCase();
      const gYear = gParts[2];
      
      if (parseInt(gDay, 10) !== parseInt(fDay, 10)) return false;
      
      const geoMonthMap: { [key: number]: string[] } = {
        1: ['იან', 'იანვ'],
        2: ['თებ', 'თებე'],
        3: ['მარ', 'მარტ'],
        4: ['აპრ', 'აპრი'],
        5: ['მაი', 'მაის'],
        6: ['ივნ', 'ივნი'],
        7: ['ივლ', 'ივლი'],
        8: ['აგვ', 'აგვი'],
        9: ['სექ', 'სექტ'],
        10: ['ოქტ', 'ოქტო'],
        11: ['ნოე', 'ნოემ'],
        12: ['დეკ', 'დეკე']
      };
      
      const allowedPrefixes = geoMonthMap[fMonth];
      if (!allowedPrefixes) return false;
      
      const monthMatched = allowedPrefixes.some(prefix => gMonthStr.startsWith(prefix));
      if (!monthMatched) return false;
      
      if (gYear) {
        const fullFYear = fYear;
        const shortFYear = fYear.slice(-2);
        const cleanGYear = gYear.trim();
        if (cleanGYear !== fullFYear && cleanGYear !== shortFYear) {
          return false;
        }
      }
      
      return true;
    } catch {
      return false;
    }
  };

  const patientMatchesDate = (p: PatientProfile): boolean => {
    if (datePreset === 'all') return true;

    if (datePreset === 'today') {
      const lastVisitMatch = p.lastVisit.toLowerCase().includes('დღეს');
      const historyMatch = p.history.some(h => h.date.toLowerCase().includes('დღეს') || h.date.toLowerCase().includes('today') || h.date.toLowerCase().includes('erp'));
      return lastVisitMatch || historyMatch;
    }

    if (datePreset === 'yesterday') {
      const lastVisitMatch = p.lastVisit.toLowerCase().includes('გუშინ');
      const historyMatch = p.history.some(h => h.date.toLowerCase().includes('გუშინ') || h.date.toLowerCase().includes('yesterday'));
      return lastVisitMatch || historyMatch;
    }

    if (datePreset === 'custom') {
      if (!dateFilter) return true;
      return p.history.some(h => isSameDate(h.date, dateFilter));
    }

    return true;
  };

  const handleClearDateFilter = () => {
    setDateFilter('');
    setDatePreset('all');
  };

  const handlePresetChange = (preset: 'all' | 'today' | 'yesterday' | 'custom') => {
    setDatePreset(preset);
    if (preset !== 'custom') {
      setDateFilter('');
    }
  };

  const filteredPatients = patients.filter(p => {
    const matchesSearch = searchQuery === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.phone.includes(searchQuery) ||
      p.personalId.includes(searchQuery);

    const matchesDate = patientMatchesDate(p);

    return matchesSearch && matchesDate;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-6"
    >
      {/* Header and Add patient action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none flex items-center gap-2">
            პაციენტების ბაზა
          </h2>
          <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
            კლინიკის რეგისტრირებული პაციენტების სრული ბაზა, სამედიცინო ისტორია და დიაგნოსტიკური ფაილები.
          </p>
        </div>
        <button 
          onClick={() => setShowAddPatientModal(true)}
          className="bg-primary hover:bg-primary-hover text-on-primary py-2.5 px-4 rounded-xl font-sans font-bold text-xs flex items-center justify-center gap-2 shadow-sm pointer-events-auto cursor-pointer active:scale-95 transition-all"
        >
          <UserPlus className="w-4 h-4 stroke-[2.5]" />
          <span>ახალი პაციენტი</span>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* LEFT COMPONENT - PATIENT DIRECTORY & QUICK LIST (Col 4) */}
        <div className="col-span-12 lg:col-span-5 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-4 space-y-4">
          {/* Internal search field & filters */}
          <div className="space-y-3 font-sans">
            {/* Search inputs */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black text-outline uppercase tracking-wider">ძებნა</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-4 h-4" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="მოძებნეთ სახელით, პირადი ID-ით, ტელეფონით..."
                  className="w-full bg-surface-container-low border border-outline-variant/30 focus:border-primary focus:ring-1 focus:ring-primary/20 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold outline-none transition-all text-on-surface"
                />
              </div>
            </div>

            {/* Date filter section */}
            <div className="flex flex-col gap-2 pt-2 border-t border-outline-variant/30">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-black text-outline uppercase tracking-wider flex items-center gap-1">
                  <CalendarDays className="w-3.5 h-3.5 text-primary" />
                  ვიზიტის თარიღი
                </label>
                {(dateFilter || datePreset !== 'all') && (
                  <button 
                    onClick={handleClearDateFilter}
                    type="button"
                    className="text-[10px] text-primary hover:underline font-bold cursor-pointer"
                  >
                    გასუფთავება
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={datePreset}
                  onChange={(e) => handlePresetChange(e.target.value as any)}
                  className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold rounded-xl px-3 py-2 outline-none cursor-pointer focus:border-primary text-on-surface"
                >
                  <option value="all">ნებისმიერი დრო</option>
                  <option value="today">დღეს</option>
                  <option value="yesterday">გუშინ</option>
                  <option value="custom">არჩეული დღე...</option>
                </select>

                {datePreset === 'custom' ? (
                  <input 
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="bg-surface-container-low border border-outline-variant/30 text-xs font-semibold rounded-xl px-3 py-1 outline-none focus:border-primary text-on-surface w-full"
                  />
                ) : (
                  <div className="bg-surface-container/20 border border-outline-variant/20 rounded-xl px-3 py-2 text-[10px] text-outline font-semibold flex items-center justify-center">
                    {datePreset === 'all' && "ყველა ვიზიტი"}
                    {datePreset === 'today' && "მხოლოდ დღეს"}
                    {datePreset === 'yesterday' && "მხოლოდ გუშინ"}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {filteredPatients.length > 0 ? (
              filteredPatients.map((p) => {
                const isActiveSel = p.id === selectedPatient.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => handlePatientClick(p.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                      isActiveSel 
                        ? 'bg-primary-fixed/20 border-primary shadow-sm'
                        : 'bg-white border-outline-variant/40 hover:bg-surface-container-low/50'
                    }`}
                  >
                    <div>
                      <h4 className="font-display font-black text-sm text-on-surface leading-tight">
                        {p.name}
                      </h4>
                      <p className="text-[10px] font-mono text-outline font-bold uppercase mt-1">
                        კოდი: {p.id} • {p.age} წლის
                      </p>
                      <span className="inline-block mt-2 font-sans font-bold text-[10px] px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                        {p.status}
                      </span>
                    </div>

                    <div className="text-right text-xs">
                      <p className="font-sans font-bold text-on-surface-variant flex items-center gap-1">
                        <Phone className="w-3 h-3 text-outline" /> {p.phone}
                      </p>
                      {p.debt > 0 && (
                        <p className="font-sans font-bold text-error mt-1">
                          ვალი: ${p.debt}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-xs font-sans text-outline font-medium">
                შედეგები ვერ მოიძებნა
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COMPONENT - EXPANDED VISUAL PROFILE DETAILS CARD (Col 8) */}
        <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 space-y-6">
          
          {/* Patient Profile Header Card */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/30 pb-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary font-bold text-lg flex items-center justify-center font-display uppercase">
                {selectedPatient.name.split(' ').slice(0, 2).map(n => n[0]).join('') || 'П'}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-display text-2xl font-black text-on-surface leading-none">
                    {selectedPatient.name}
                  </h3>
                  <span className="text-[10px] font-sans font-black px-2.5 py-0.5 bg-secondary-container/30 text-secondary border border-secondary/20 rounded-full lowercase tracking-wider">
                    {selectedPatient.status}
                  </span>
                </div>
                <p className="text-[11px] font-mono font-bold text-outline uppercase mt-1.5">
                  პირადი ID: {selectedPatient.personalId} • სქესი: {selectedPatient.gender === 'female' ? 'მდედრობითი' : 'მამრობითი'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Metrics (Last Visit, Upcoming, Debt) */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-surface-container-low/70 border border-outline-variant/30 p-3.5 rounded-xl">
              <span className="text-[10px] font-sans font-bold text-outline uppercase">ბოლო ვიზიტი</span>
              <p className="font-display text-base font-extrabold text-on-surface mt-1">{selectedPatient.lastVisit}</p>
            </div>
            <div className="bg-surface-container-low/70 border border-outline-variant/30 p-3.5 rounded-xl">
              <span className="text-[10px] font-sans font-bold text-outline uppercase">მომდევნო რიგი</span>
              <p className="font-display text-base font-extrabold text-primary mt-1">24 ნოე, 2023</p>
            </div>
            <div className="bg-surface-container-low/70 border border-outline-variant/30 p-3.5 rounded-xl">
              <span className="text-[10px] font-sans font-bold text-outline uppercase">დავალიანება</span>
              <p className="font-display text-base font-extrabold text-error mt-1">${selectedPatient.debt.toFixed(2)}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Medical History Timeline Block */}
            <div className="space-y-4">
              <h4 className="font-display text-base font-black text-on-surface flex items-center gap-1.5">
                <History className="w-4 h-4 text-primary" />
                სამედიცინო ისტორია
              </h4>
              
              <div className="space-y-4 pl-3 border-l-2 border-outline-variant/40">
                {selectedPatient.history.length > 0 ? (
                  selectedPatient.history.map((h, idx) => (
                    <div key={idx} className="relative group">
                      {/* Indicator dot */}
                      <span className={`absolute -left-[19px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${
                        h.status === 'completed' ? 'bg-secondary' : 'bg-primary'
                      }`}></span>
                      
                      <p className="text-[10px] font-mono text-outline font-bold uppercase">{h.date}</p>
                      <h5 className="font-display text-xs font-extrabold text-on-surface mt-0.5">{h.title}</h5>
                      <p className="text-[10.5px] font-sans font-semibold text-on-surface-variant mt-0.5">
                        სტომატოლოგი: {h.doctor}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs font-sans text-outline italic py-2">ისტორია ცარიელია</p>
                )}
              </div>
            </div>

            {/* Diagnostic Attachments Upload & Listing Block */}
            <div className="space-y-4">
              <h4 className="font-display text-base font-black text-on-surface flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-primary" />
                მიმაგრებული დოკუმენტები
              </h4>

              {/* Document rows */}
              <div className="space-y-2">
                {selectedPatient.attachments.length > 0 ? (
                  selectedPatient.attachments.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white border border-outline-variant/45 rounded-xl hover:border-primary/40 transition-colors">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-primary" />
                        <div>
                          <p className="font-sans font-bold text-xs text-on-surface truncate max-w-[140px]" title={file.name}>
                            {file.name}
                          </p>
                          <p className="text-[9px] font-mono text-outline font-bold mt-0.5">
                            {file.size} • {file.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1.5">
                        <button className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer rounded hover:bg-surface-container">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 text-on-surface-variant hover:text-primary transition-colors cursor-pointer rounded hover:bg-surface-container">
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs font-sans text-outline italic py-1">ჩანაწერები არ არის</p>
                )}
              </div>

              {/* Drag & Drop File Upload Area */}
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  isDragOver
                    ? 'border-primary bg-primary/5 scale-[1.01]'
                    : 'border-outline-variant/80 hover:border-primary/50 bg-surface-container-low/40'
                }`}
              >
                <Upload className="w-7 h-7 text-outline mb-2 stroke-[1.5]" />
                <p className="text-[11px] font-sans font-bold text-on-surface">ჩააგდეთ რენტგენის სურათები აქ</p>
                <p className="text-[9px] font-mono text-outline uppercase font-bold mt-1">ან დააწკაპუნეთ ასატვირთავად</p>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Add Patient Modal */}
      {showAddPatientModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-55">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-md w-full p-6 border border-outline-variant overflow-hidden shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <h3 className="font-display font-black text-lg text-on-surface">ახალი პაციენტის დამატება</h3>
              <button 
                onClick={() => setShowAddPatientModal(false)}
                className="text-on-surface-variant hover:text-primary p-1 rounded-full cursor-pointer hover:bg-surface-container"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddPatient} className="space-y-3 font-sans">
              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">სრული სახელი</label>
                <input 
                  type="text" 
                  required
                  value={newPatientName}
                  onChange={(e) => setNewPatientName(e.target.value)}
                  placeholder="სახელი და გვარი"
                  className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">ტელეფონი</label>
                  <input 
                    type="text" 
                    required
                    value={newPatientPhone}
                    onChange={(e) => setNewPatientPhone(e.target.value)}
                    placeholder="მობილურის ნომერი"
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">ელ-ფოსტა</label>
                  <input 
                    type="email" 
                    value={newPatientEmail}
                    onChange={(e) => setNewPatientEmail(e.target.value)}
                    placeholder="client@mail.com"
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">პირადი ID</label>
                  <input 
                    type="text" 
                    value={newPatientPersonalId}
                    onChange={(e) => setNewPatientPersonalId(e.target.value)}
                    placeholder="11 ნიშნა რიცხვი"
                    maxLength={11}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-black uppercase text-outline mb-1">ასაკი</label>
                  <input 
                    type="number" 
                    value={newPatientAge}
                    onChange={(e) => setNewPatientAge(Math.max(1, parseInt(e.target.value) || 30))}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-xl px-3 py-2 text-xs font-semibold outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase text-outline mb-1">სქესი</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                    <input 
                      type="radio" 
                      name="gender" 
                      checked={newPatientGender === 'female'} 
                      onChange={() => setNewPatientGender('female')} 
                    />
                    <span>მდედრობითი</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-xs font-bold cursor-pointer">
                    <input 
                      type="radio" 
                      name="gender" 
                      checked={newPatientGender === 'male'} 
                      onChange={() => setNewPatientGender('male')} 
                    />
                    <span>მამრობითი</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setShowAddPatientModal(false)}
                  className="flex-1 border border-outline hover:bg-surface-container px-4 py-2.5 rounded-xl font-bold text-xs text-on-surface cursor-pointer"
                >
                  გაუქმება
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary-hover text-on-primary px-4 py-2.5 rounded-xl font-bold text-xs cursor-pointer shadow-sm shadow-primary/10 transition-colors"
                >
                  დადასტურება
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
