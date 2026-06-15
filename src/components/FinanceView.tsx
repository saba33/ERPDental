import React, { useState } from 'react';
import { 
  TrendingUp, 
  Download, 
  Calendar, 
  Filter, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight,
  MoreVertical,
  Activity,
  CreditCard,
  CheckCircle,
  Clock,
  AlertOctagon,
  Award
} from 'lucide-react';
import { FinancialRecord, Doctor } from '../types';
import { motion } from 'motion/react';

interface FinanceViewProps {
  finances: FinancialRecord[];
  onViewDoctorProfile: (doctorName: string) => void;
  doctors: Doctor[];
}

export default function FinanceView({ finances, onViewDoctorProfile, doctors }: FinanceViewProps) {
  const [chartMode, setChartMode] = useState<'revenue' | 'patients'>('revenue');
  const [filterStatus, setFilterStatus] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  // Time navigation state default to real-world current system time
  const d = new Date();
  const [selectedYear, setSelectedYear] = useState<string>(String(d.getFullYear()));
  const [selectedMonth, setSelectedMonth] = useState<string>(String(d.getMonth() + 1).padStart(2, '0'));
  
  // Interactive branch selection ('all', 'leonidze', 'gorgasli')
  const [selectedBranch, setSelectedBranch] = useState<'all' | 'leonidze' | 'gorgasli'>('all');

  // Helper to determine if a period is in the future (Current context simulated date: June 2026)
  const checkIfFutureInOverview = (yearStr: string, monthStr: string) => {
    const curYear = 2026;
    const curMonth = 6;
    const targetY = parseInt(yearStr, 10);
    const targetM = parseInt(monthStr, 10);
    if (targetY > curYear) return true;
    if (targetY === curYear && targetM > curMonth) return true;
    return false;
  };

  // Baseline revenue & patient indexes for a polished representation
  const leoBaseRev = [12000, 18000, 15000, 24000, 32000, 21000, 29000, 17000, 22000, 25000, 21000, 28000];
  const gorBaseRev = [10000, 14000, 13000, 20000, 28000, 19000, 25000, 15000, 18000, 22000, 19000, 24000];
  const leoBasePat = [240, 290, 270, 340, 420, 310, 395, 280, 320, 360, 310, 380];
  const gorBasePat = [180, 220, 200, 280, 350, 260, 310, 220, 260, 290, 250, 300];

  // Dynamic monthly chart values responding to branch and year selection
  const chartValues = Array(8).fill(0).map((_, idx) => {
    const monthStr = String(idx + 1).padStart(2, '0');
    const isFuturePeriod = checkIfFutureInOverview(selectedYear, monthStr);
    
    let baseVal = 0;
    if (!isFuturePeriod) {
      if (chartMode === 'revenue') {
        if (selectedBranch === 'all') {
          baseVal = leoBaseRev[idx] + gorBaseRev[idx];
        } else if (selectedBranch === 'leonidze') {
          baseVal = leoBaseRev[idx];
        } else {
          baseVal = gorBaseRev[idx];
        }
      } else {
        if (selectedBranch === 'all') {
          baseVal = leoBasePat[idx] + gorBasePat[idx];
        } else if (selectedBranch === 'leonidze') {
          baseVal = leoBasePat[idx];
        } else {
          baseVal = gorBasePat[idx];
        }
      }
    }

    // Accumulate actual dynamic transaction values
    const dynamicTransactions = finances.filter(f => {
      let fYear = '';
      let fMonth = '';
      if (f.date && f.date.includes('-')) {
        const parts = f.date.split('-');
        fYear = parts[0];
        fMonth = parts[1];
      }
      const matchYear = fYear === selectedYear;
      const matchMonth = fMonth === monthStr;
      const matchBranch = selectedBranch === 'all' || f.branch === selectedBranch;
      return matchYear && matchMonth && matchBranch;
    });

    if (chartMode === 'revenue') {
      const sumDynamic = dynamicTransactions.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
      return baseVal + sumDynamic;
    } else {
      return baseVal + dynamicTransactions.length;
    }
  });

  const maxVal = Math.max(...chartValues, 1);

  // Dynamic KPI Metrics (Total Revenue and Active Patients Card Values with branch scaling)
  const isSelectedPeriodFuture = checkIfFutureInOverview(selectedYear, selectedMonth);
  
  // Previous month calculation
  let prevMonth = String(parseInt(selectedMonth, 10) - 1).padStart(2, '0');
  let prevYear = selectedYear;
  if (prevMonth === '00') {
    prevMonth = '12';
    prevYear = String(parseInt(selectedYear, 10) - 1);
  }
  const isPrevPeriodFuture = checkIfFutureInOverview(prevYear, prevMonth);

  let baseRevenue = isSelectedPeriodFuture ? 0 : 142580;
  let basePatients = isSelectedPeriodFuture ? 0 : 1248;
  let previousMoRevenue = isPrevPeriodFuture ? 0 : 126800;

  if (selectedBranch === 'leonidze') {
    baseRevenue = isSelectedPeriodFuture ? 0 : 82450;
    basePatients = isSelectedPeriodFuture ? 0 : 715;
    previousMoRevenue = isPrevPeriodFuture ? 0 : 73900;
  } else if (selectedBranch === 'gorgasli') {
    baseRevenue = isSelectedPeriodFuture ? 0 : 60130;
    basePatients = isSelectedPeriodFuture ? 0 : 533;
    previousMoRevenue = isPrevPeriodFuture ? 0 : 52900;
  }

  // Aggregate user records on the selected month & year & branch
  const recordsInSelection = finances.filter(f => {
    let fYear = '';
    let fMonth = '';
    if (f.date && f.date.includes('-')) {
      const parts = f.date.split('-');
      fYear = parts[0];
      fMonth = parts[1];
    }
    const matchYear = fYear === selectedYear;
    const matchMonth = fMonth === selectedMonth;
    const matchBranch = selectedBranch === 'all' || f.branch === selectedBranch;
    return matchYear && matchMonth && matchBranch;
  });

  const newRevenueFromUsers = recordsInSelection.filter(f => f.status === 'paid').reduce((sum, f) => sum + f.amount, 0);
  const totalRevenue = baseRevenue + newRevenueFromUsers;
  const totalPatients = basePatients + recordsInSelection.length;

  let revenueGrowthPercentage = '0.0';
  if (previousMoRevenue > 0) {
    revenueGrowthPercentage = (((totalRevenue - previousMoRevenue) / previousMoRevenue) * 100).toFixed(1);
  } else if (totalRevenue > 0) {
    revenueGrowthPercentage = '100.0';
  }

  // Filter & Sort Finances Table List
  const filteredFinances = finances
    .filter(record => {
      let rYear = '';
      let rMonth = '';
      if (record.date && record.date.includes('-')) {
        const parts = record.date.split('-');
        rYear = parts[0];
        rMonth = parts[1];
      }
      
      const matchYear = rYear === selectedYear;
      const matchMonth = rMonth === selectedMonth;
      const matchBranch = selectedBranch === 'all' || record.branch === selectedBranch;
      const matchStatus = filterStatus === 'all' || record.status === filterStatus;

      return matchYear && matchMonth && matchBranch && matchStatus;
    })
    .sort((a, b) => {
      const amtA = a.amount;
      const amtB = b.amount;
      return sortAsc ? amtA - amtB : amtB - amtA;
    });

  // Hotlink top doctor Sarah Jenkins
  const topDocName = 'დოქტორ სარა ჯენკინსი';
  const topDoc = doctors.find(d => d.name === topDocName) || {
    name: 'დოქტორ სარა ჯენკინსი',
    role: 'ორთოდონტი სპეციალისტი',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAT42LSAO03PWyQcYXt4lWmmDBd5J-IdrbYMUvXJLcI0rU80bvy8OmiNK8aJ6Y_rMpxK_aRsf8hYdGRMjmuhcmDPuJ7jcscn53Vr4Jxdkp1g9St6L578fussaK27-6xHR-fxpEyvkX10Arnmnq93CoIaSUhL_klvJrNVanRjFakOJz4-0T6h8TLRZBHqrol7ImYXFTClEAKcmYPgFivh8fRd3rBhN5cmYw9gBWPjy3PCsIcpg4_eShEksDYYxKfRV2MfKsCuEIlxu8'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="p-6 max-w-[1440px] mx-auto space-y-8"
    >
      {/* Financial Overview Page Header with dynamic selectors */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl text-on-surface font-extrabold tracking-tight leading-none text-primary">
            ფინანსური მიმოხილვა
          </h2>
          <p className="font-sans text-sm text-on-surface-variant font-medium mt-2">
            მიმდინარე ფისკალური პერიოდის დეტალური ეფექტიანობის ანალიტიკა.
          </p>
        </div>
        
        {/* Dynamic Controls: Year, Month, Branch filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Time Selector Dropdown */}
          <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-xl border border-outline-variant/40 shadow-sm">
            <Calendar className="w-4 h-4 text-primary ml-1" />
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent border-none text-xs font-sans font-black outline-none cursor-pointer text-on-surface focus:text-primary transition-all pr-1"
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
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-transparent border-none text-xs font-sans font-black outline-none cursor-pointer text-on-surface focus:text-primary transition-all"
            >
              {[2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030].map(y => (
                <option key={y} value={String(y)}>{y} წელი</option>
              ))}
            </select>
          </div>

          {/* Branch Filter Dropdown */}
          <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-xl border border-outline-variant/40 shadow-sm">
            <Filter className="w-4 h-4 text-primary ml-1" />
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value as any)}
              className="bg-transparent border-none text-xs font-sans font-black outline-none cursor-pointer text-on-surface focus:text-primary transition-all pr-1"
            >
              <option value="all">ყველა ფილიალი</option>
              <option value="leonidze">ლეონიძის ფილიალი</option>
              <option value="gorgasli">გორგასლის ფილიალი</option>
            </select>
          </div>

          <button className="px-4 py-2 bg-primary hover:bg-primary-hover active:scale-95 text-on-primary rounded-xl font-sans font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm shadow-primary/10 transition-all">
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>ანგარიშის ექსპორტი</span>
          </button>
        </div>
      </div>

      {/* Bento Grid layout for Stats cards */}
      <div className="grid grid-cols-12 gap-5">
        
        {/* Stat Card 1: Total Revenue */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg hover:border-outline/30 transition-all duration-300">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-secondary-container/30 text-secondary rounded-xl">
              <CreditCard className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className={`font-sans font-bold text-xs flex items-center px-2.5 py-1 rounded-full border ${
              parseFloat(revenueGrowthPercentage) >= 0 
                ? 'text-secondary bg-secondary-container/20 border-secondary/20' 
                : 'text-error bg-error-container/20 border-error/20'
            }`}>
              <TrendingUp className="w-3.5 h-3.5 mr-1 stroke-[2.5]" />
              {parseFloat(revenueGrowthPercentage) >= 0 ? '+' : ''}{revenueGrowthPercentage}%
            </span>
          </div>
          <div className="mt-5">
            <p className="font-sans font-semibold text-xs text-on-surface-variant uppercase tracking-wider">
              მთლიანი შემოსავალი ამ თვეში
            </p>
            <h3 className="font-display text-4xl text-on-surface font-extrabold mt-1 tracking-tight leading-none">
              ${totalRevenue.toLocaleString()}
            </h3>
            <p className="text-[11px] text-outline font-sans font-medium mt-2 italic">
              წინა თვესთან შედარებით: <span className="font-bold text-on-surface">${previousMoRevenue.toLocaleString()}</span>
            </p>
          </div>
        </div>

        {/* Stat Card 2: Active Patients */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg hover:border-outline/30 transition-all duration-300">
          <div className="flex items-start justify-between">
            <div className="p-3 bg-primary-fixed text-primary rounded-xl">
              <Activity className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-secondary font-sans font-bold text-xs flex items-center bg-secondary-container/20 px-2.5 py-1 rounded-full border border-secondary/20">
              <TrendingUp className="w-3.5 h-3.5 mr-1 stroke-[2.5]" />
              +4.2%
            </span>
          </div>
          <div className="mt-5">
            <p className="font-sans font-semibold text-xs text-on-surface-variant uppercase tracking-wider">
              აქტიური პაციენტები
            </p>
            <h3 className="font-display text-4xl text-on-surface font-extrabold mt-1 tracking-tight leading-none">
              {totalPatients.toLocaleString()}
            </h3>
            <p className="text-[11px] text-outline font-sans font-medium mt-2 italic">
              <span className="font-bold text-on-surface">{recordsInSelection.length}</span> ახალი ვიზიტი ამ პერიოდში
            </p>
          </div>
        </div>

        {/* Stat Card 3: Top Doctor */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 flex flex-col hover:shadow-lg hover:border-outline/30 transition-all duration-300">
          <p className="font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider mb-4">
            ყველაზე მოთხოვნადი ექიმი
          </p>
          <div className="flex items-center gap-4">
            <img 
              className="w-14 h-14 rounded-full object-cover border-2 border-primary-fixed shadow-sm pointer-events-none" 
              src={topDoc.avatar}
              alt="სტომატოლოგი ქირურგის პორტრეტი" 
            />
            <div>
              <p className="font-display text-base font-extrabold text-on-surface leading-tight">
                {topDoc.name}
              </p>
              <p className="font-sans text-[11px] font-semibold text-on-surface-variant mt-1">
                {topDoc.role}
              </p>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-outline-variant/40 flex justify-between items-center">
            <span className="text-[11px] font-sans font-bold px-2.5 py-1 bg-surface-container rounded-full text-on-surface-variant flex items-center gap-1.5">
              <Award className="w-[14px] h-[14px] text-primary" />
              142 ჩანაწერი
            </span>
            <button 
              onClick={() => onViewDoctorProfile(topDoc.name)}
              className="text-primary font-sans font-bold text-xs cursor-pointer hover:underline bg-transparent border-none outline-none"
            >
              პროფილის ნახვა
            </button>
          </div>
        </div>

        {/* Main Revenue Chart Area */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition-all duration-300">
          <div className="p-6 border-b border-outline-variant/40 flex justify-between items-center">
            <div>
              <h4 className="font-display text-lg text-on-surface font-extrabold">
                შემოსავლის ზრდა
              </h4>
              <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">
                ყოველთვიური შემოსავლის მონიტორინგი მიზნებთან მიმართებაში
              </p>
            </div>
            <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant/30">
              <button 
                onClick={() => setChartMode('revenue')}
                className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg cursor-pointer transition-all ${
                  chartMode === 'revenue' 
                    ? 'bg-surface-container-lowest shadow-sm text-primary' 
                    : 'text-on-surface-variant'
                }`}
              >
                შემოსავალი
              </button>
              <button 
                onClick={() => setChartMode('patients')}
                className={`px-3 py-1.5 text-xs font-sans font-bold rounded-lg cursor-pointer transition-all ${
                  chartMode === 'patients' 
                    ? 'bg-surface-container-lowest shadow-sm text-primary' 
                    : 'text-on-surface-variant'
                }`}
              >
                პაციენტები
              </button>
            </div>
          </div>
          
          {/* Custom SVG Bar Chart */}
          <div className="p-6 flex-1 flex flex-col justify-end min-h-[300px]">
            <div className="h-64 flex items-end justify-between gap-3 px-2">
              {chartValues.map((val, idx) => {
                const monthName = ['იან', 'თებ', 'მარ', 'აპრ', 'მაი', 'ივნ', 'ივლ', 'აგვ'][idx];
                const heightPercent = val === 0 ? '5%' : `${(val / maxVal) * 85}%`;
                const isMax = idx === 4; // highlighting May "მაი" as in screenshots
                return (
                  <div key={idx} className="flex-1 h-full flex flex-col justify-end items-center group relative cursor-pointer">
                    {/* Tooltip on hover */}
                    <div className="absolute -top-10 scale-0 group-hover:scale-100 bg-inverse-surface text-inverse-on-surface text-[10px] px-2 py-1 rounded-xl transition-all duration-150 z-10 shadow-lg font-sans font-bold">
                      {chartMode === 'revenue' ? `$${val.toLocaleString()}` : `${val} პაც.`}
                    </div>
                    {/* Bar graphic */}
                    <div 
                      style={{ height: heightPercent }}
                      className={`w-full rounded-t-lg transition-all duration-500 hover:opacity-90 ${
                        isMax 
                          ? 'bg-primary shadow-md shadow-primary/20' 
                          : 'bg-primary-fixed'
                      }`}
                    ></div>
                    <span className="text-[10px] text-outline font-sans font-bold tracking-wider mt-3 uppercase">
                      {monthName}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Service Breakdown Ring Chart */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl p-6 flex flex-col hover:shadow-md transition-all duration-300">
          <h4 className="font-display text-lg text-on-surface font-extrabold">
            სერვისების განაწილება
          </h4>
          <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">
            შემოსავლის განაწილება პროცედურების მიხედვით
          </p>

          <div className="flex-1 flex flex-col justify-center items-center py-6">
            <div className="relative w-40 h-40 flex flex-col items-center justify-center">
              {/* Complex SVG Circle for beautiful concentric rings */}
              <svg className="w-full h-full transform -rotate-90">
                {/* Secondary track (Orthodontics - 24%) */}
                <circle 
                  cx="80" 
                  cy="80" 
                  r="62" 
                  stroke="#c1c6d4" 
                  strokeWidth="14" 
                  fill="transparent" 
                  className="text-surface-container-high"
                />
                {/* Primary Ring Preventative - 64% */}
                <circle 
                  cx="80" 
                  cy="80" 
                  r="62" 
                  stroke="#005dac" 
                  strokeWidth="14" 
                  strokeDasharray={389}
                  strokeDashoffset={389 * (1 - 0.64)}
                  strokeLinecap="round"
                  fill="transparent" 
                />
                {/* Tertiary content segment overlay */}
                <circle 
                  cx="80" 
                  cy="80" 
                  r="62" 
                  stroke="#006e1c" 
                  strokeWidth="14" 
                  strokeDasharray={389}
                  strokeDashoffset={389 * (1 - 0.24)}
                  strokeLinecap="round"
                  fill="transparent" 
                  className="rotate-45 origin-center"
                />
              </svg>

              <div className="absolute text-center">
                <p className="font-display text-3xl font-extrabold text-on-surface leading-none">64%</p>
                <p className="text-[10px] text-on-surface-variant font-sans font-bold uppercase mt-1">პრევენციული</p>
              </div>
            </div>
          </div>

          <div className="space-y-3 mt-4 border-t border-outline-variant/40 pt-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary inline-block"></span>
                <span className="font-sans text-xs font-semibold text-on-surface">შემოწმება და წმენდა</span>
              </div>
              <span className="font-sans font-bold text-xs text-on-surface">$91,251</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-secondary inline-block"></span>
                <span className="font-sans text-xs font-semibold text-on-surface">ორთოდონტია</span>
              </div>
              <span className="font-sans font-bold text-xs text-on-surface">$34,219</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-tertiary-container inline-block"></span>
                <span className="font-sans text-xs font-semibold text-on-surface">გადაუდებელი დახმარება</span>
              </div>
              <span className="font-sans font-bold text-xs text-on-surface">$17,110</span>
            </div>
          </div>
        </div>

        {/* Detailed Transactions Table Card */}
        <div className="col-span-12 bg-surface-container-lowest border border-outline-variant/60 rounded-2xl overflow-hidden hover:shadow-md transition-all duration-300">
          <div className="p-6 border-b border-outline-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-lg text-on-surface font-extrabold">
                ბოლო ფინანსური ჩანაწერები
              </h4>
              <p className="font-sans text-xs text-on-surface-variant font-medium mt-1">
                დაზღვევის მოთხოვნებისა და გადახდების ჩამონათვალი
              </p>
            </div>
            <div className="flex gap-2">
              {/* Interactive Status Segment Controls */}
              <select 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="bg-surface-container-low border border-outline-variant/30 text-xs font-sans font-bold px-3 py-2 rounded-xl outline-none focus:ring-1 focus:ring-primary text-on-surface cursor-pointer"
              >
                <option value="all">ყველა სტატუსი</option>
                <option value="paid">გადახდილი</option>
                <option value="pending">მოლოდინში</option>
                <option value="overdue">ვადაგადაცილებული</option>
              </select>

              {/* Dynamic sorting toggler */}
              <button 
                onClick={() => setSortAsc(!sortAsc)}
                className="px-3 py-2 border border-outline-variant/50 hover:bg-surface-container-low rounded-xl flex items-center gap-2 text-xs font-sans font-bold text-on-surface cursor-pointer transition-colors"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>{sortAsc ? 'თანხა: მზარდი' : 'თანხა: კლებადი'}</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider">პაციენტის სახელი</th>
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider">სერვისის ტიპი</th>
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider">ექიმი</th>
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider">სტატუსი</th>
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider">თარიღი</th>
                  <th className="px-6 py-4 font-sans font-bold text-xs text-on-surface-variant uppercase tracking-wider text-right">თანხა</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/40">
                {filteredFinances.length > 0 ? (
                  filteredFinances.map((record) => (
                    <tr key={record.id} className="hover:bg-surface-container-low/50 transition-colors group">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-fixed/80 text-on-primary-fixed font-bold flex items-center justify-center text-xs font-sans">
                          {record.patientInitials}
                        </div>
                        <span className="font-sans font-bold text-xs text-on-surface group-hover:text-primary transition-colors">
                          {record.patientName}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 bg-surface-container text-on-surface-variant font-sans font-bold text-[10px] rounded-full uppercase tracking-wide">
                          {record.serviceType}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-sans text-xs font-semibold text-on-surface-variant">
                        {record.doctorName}
                      </td>
                      <td className="px-6 py-4">
                        {record.status === 'paid' && (
                          <div className="flex items-center gap-1.5 text-secondary font-sans font-bold text-xs">
                            <span className="w-2 h-2 rounded-full bg-secondary"></span>
                            <span>გადახდილი</span>
                          </div>
                        )}
                        {record.status === 'pending' && (
                          <div className="flex items-center gap-1.5 text-primary font-sans font-bold text-xs">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            <span>მოლოდინში</span>
                          </div>
                        )}
                        {record.status === 'overdue' && (
                          <div className="flex items-center gap-1.5 text-error font-sans font-bold text-xs">
                            <span className="w-2 h-2 rounded-full bg-error"></span>
                            <span>ვადაგადაცილებული</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 font-sans text-xs font-semibold text-on-surface-variant">
                        {record.date}
                      </td>
                      <td className="px-6 py-4 font-sans font-extrabold text-xs text-on-surface text-right">
                        ${record.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-xs font-sans font-medium text-outline">
                      ჩანაწერი არ არის
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Simple table footer with page counts */}
          <div className="p-4 bg-surface-container-low border-t border-outline-variant/40 flex items-center justify-between">
            <span className="text-[11px] font-sans font-semibold text-on-surface-variant">
              ნაჩვენებია {filteredFinances.length} ჩანაწერი {finances.length}-დან
            </span>
            <div className="flex items-center gap-2">
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-outline-variant/50 bg-white hover:bg-surface-container active:scale-95 transition-all text-on-surface-variant cursor-pointer">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-sans font-bold px-2">
                გვერდი 1 - 1-დან
              </span>
              <button className="w-8 h-8 flex items-center justify-center rounded-xl border border-outline-variant/50 bg-white hover:bg-surface-container active:scale-95 transition-all text-on-surface-variant cursor-pointer">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
