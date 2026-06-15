/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Appointment {
  id: string; // e.g. "APT-001"
  patientName: string;
  patientInitials: string;
  patientPhone: string;
  patientPersonalId: string;
  patientAge: number;
  patientGender: 'male' | 'female';
  serviceType: string;
  doctorName: string;
  status: 'paid' | 'pending' | 'overdue' | 'active' | 'completed'; // active = მიმდინარე, pending = მოლოდინში, overdue = ვადაგადაცილებული, paid = გადახდილი, completed = დასრულებული
  date: string; // e.g. "2023-10-23" or "2024-05-24" etc.
  time: string; // e.g. "10:00"
  duration: string; // e.g. "10:00 - 11:00"
  cabinet: string; // "კაბინეტი I", "კაბინეტი II", "კაბინეტი III"
  branch: 'leonidze' | 'gorgasli';
  amount: number;
  note?: string;
}

export interface Doctor {
  name: string;
  role: string;
  rating: number;
  experience: number;
  active: boolean;
  avatar: string;
  phone?: string;
  personalId?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string; // "ერთეული", "კოლოფი", "ამპულა"
  status: 'in_stock' | 'low_stock' | 'out_of_stock'; // მარაგშია / მცირე მარაგი / ამოწურულია
  lastReceipt: string;
}

export interface RecentOrder {
  id: string;
  vendor: string;
  status: 'on_way' | 'processing' | 'pending'; // გზაშია / დამუშავება / მოლოდინი
  description: string;
  expectedDate: string;
}

export interface ShiftMatrix {
  doctorName: string;
  role: string;
  avatar: string;
  schedule: {
    ორშ: boolean;
    სამ: boolean;
    ოთხ: boolean;
    ხუთ: boolean;
    პარ: boolean;
    შაბ: boolean;
  };
}

export interface FinancialRecord {
  id: string;
  patientName: string;
  patientInitials: string;
  serviceType: string;
  doctorName: string;
  status: 'paid' | 'pending' | 'overdue';
  date: string;
  amount: number;
  branch?: 'leonidze' | 'gorgasli';
}
