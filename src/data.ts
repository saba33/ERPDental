import { Appointment, Doctor, InventoryItem, RecentOrder, ShiftMatrix, FinancialRecord } from './types';

export const INITIAL_DOCTORS: Doctor[] = [
  {
    name: 'დოქტორ სარა ჯენკინსი',
    role: 'ორთოდონტი სპეციალისტი',
    rating: 4.9,
    experience: 8,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZzQiV840bEwV5LencfGPB6eV4VqhlK2Jf-lCZiuRkoqkBGI1lgAOnRG6UGJT0KG4WLmlFdQjWQPP-bNmXmzhyl4hOJJTyiyQB1u99ZqxRcXXLkEiGWdjn-jATWAu9QI79YABT49L3zOxVMb4u7xeAbB61Bx4ZaLAWz3-r4qa7LFF6kv5O3e_GTZan1KPxxsWPQeCxqqfIOv-LlX9qVVV3l7KJ6w2aSO6IAP0jjalC4KpZqlgsxwJwcFTHtGYXQYPxY3je_Em8swc'
  },
  {
    name: 'დოქტორ მაიკლ ჩენი',
    role: 'ყბა-სახის ქირურგი',
    rating: 4.8,
    experience: 10,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvsbqyDe6eLbzuEy_akCof29I-D-ejLN9um7jUe_rr2qc3C8gnPdF8pHopVOjaYXEuIEgeyBZEUNYKRAERZ8bZ5yoj9gh9vgMWmislNMnuZMm62DUxrJ0C0J_VAxz7HkvM5FGF6FybpqsT-qJt7syYCX_Ob2KCn0CfEZykN5cC8EwiMVLlmYBsS8d_2bb7HsKkqn4_W0dXaRUe7saElP7w74VxYIWrucKH4rLN4FY2mBCG0ZXGVCPVTRAGCLcYm84ahqCVNbr1H78'
  },
  {
    name: 'დრ. ელენა როდრიგესი',
    role: 'ბავშვთა სტომატოლოგი',
    rating: 4.9,
    experience: 7,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGgPXhN7l-s_pz1Ll9MZPtdxKbz86EmmW8s3tiVVmn7YJ254hg3ASYvaAWZsDpMdCbss5Qwucvri_Yloe3V8wC9ZEQqNfNsavxkY-g62BYPkc5HaEys3DXSXNcuhSJercTTVbmsd4ngjrW9mW13GRvffF-3O8Hc31VyitCmhQYe6aSwED1tNgl4KKLjYv8Rmw9QOoHyuOEvRILbMOGrLDog6mpSpN3UJ1f78fvqH1brLxbbAyoP375JKZrkmDn_7pLIjchqXKDbD4'
  },
  {
    name: 'ნინო აბაშიძე',
    role: 'თერაპევტი',
    rating: 4.9,
    experience: 12,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnw4sT5ZeKrrC5T_D7kJrrqbTqtquw_6w-A0iDPWBDf1zybQFVwT3lHuYFZlyMA8IYUqzwvDmwOzSeY3hHQSMg9ja34wL-fW4_gKq-XsOPxISvtflKpYj5OZZUGxL46M08leqNh2Ys1USaD22PUMsWLMszYqCYBQ8Ui50g-nes9Y4W1KGMkTby6Rhvi-s2G9_LdmYu07JD42hKlTx-iuhcakfhoLzk_TnnoaHcUgSsO8Qb-8z2jhFfVSwmZb72pwv3XIfpDuMQygs'
  },
  {
    name: 'დოქტორი არის თორნი',
    role: 'ორთოდონტი',
    rating: 4.8,
    experience: 9,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEPPUMvKHWLfcYmJyQdgSr7UTAD-JQs3nW-VmusRNk6ToacTp5x_iTKQm7JZa9yJ7oN3qrq9q-bo8-KbNE-tNROfVGmflmMhZN301rGqpNC3iiDoC8bA6LWeyHRoDv4ouSSg2I_1bgWxq7bDLE0T8bOiFD_5rfyf7Cgp7Z_jSdTCsD4QkJTGSj7TeAFAImnjLP8Lg879BTv1WwiEjpqNen8vPCvjM2kmegvcDnX5RSoU6R4iDLmkMHP1iE9Km7-MLMPQK1wd8pNa0'
  },
  {
    name: 'დოქტორი სარა მილერი',
    role: 'რეპარატორი',
    rating: 4.7,
    experience: 6,
    active: true,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDC2kkBKZhnq22gS9mJZ3HJKTlwpvT-xV--WL-Y7XXDnFAUhNVvzdful0MyUxol3ogNyDVEUQDVIEShi396b3pinZO4c2LMROMF_BLWp46gilryYR5wLsZWSyzzESv8Szug6PwCtM9Mg_0YVgItI2076uHZsMDFy3LovYAkJt2Y6olvrgMJnaFu4G-p8wf-qC0aOy4MkXlBJh_v4g2tRns6PvhOEn7qwZbkLHZyt-gX5dV6VTcUh1FOioItsCIT5onFhNPPo3E5a9o'
  }
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  // Appointments for Calendar View (Cabinet view date: 23 ოქტომბერი, 2023)
  {
    id: 'APT-001',
    patientName: 'ჯეიმს უილსონი',
    patientInitials: 'JW',
    patientPhone: '+1 (555) 777-8888',
    patientPersonalId: '01011122233',
    patientAge: 42,
    patientGender: 'male',
    serviceType: 'გეგმიური შემოწმება',
    doctorName: 'დოქტორი არის თორნი',
    status: 'completed',
    date: '2023-10-23',
    time: '08:00',
    duration: '08:00 - 09:00',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 150
  },
  {
    id: 'APT-002',
    patientName: 'ელენა როდრიგესი',
    patientInitials: 'ER',
    patientPhone: '+1 (555) 234-5678',
    patientPersonalId: '61023456781',
    patientAge: 29,
    patientGender: 'female',
    serviceType: 'კბილების გათეთრება',
    doctorName: 'დოქტორი არის თორნი',
    status: 'completed',
    date: '2023-10-23',
    time: '10:00',
    duration: '10:00 - 11:30',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 450
  },
  {
    id: 'APT-003',
    patientName: 'რობერტ ჩენი',
    patientInitials: 'RC',
    patientPhone: '+1 (555) 345-6789',
    patientPersonalId: '01025544332',
    patientAge: 35,
    patientGender: 'male',
    serviceType: 'არხის მკურნალობა (მწვავე პულპიტი)',
    doctorName: 'დოქტორი სარა მილერი',
    status: 'active', // "სასწრაფო / მიმდინარეობს"
    date: '2023-10-23',
    time: '10:00',
    duration: '10:00 - 12:00',
    cabinet: 'კაბინეტი II',
    branch: 'leonidze',
    amount: 600,
    note: 'მწვავე პულპიტი - სასწრაფო'
  },
  {
    id: 'APT-004',
    patientName: 'მონიკა გელერი',
    patientInitials: 'MG',
    patientPhone: '+1 (555) 456-7890',
    patientPersonalId: '01019087655',
    patientAge: 31,
    patientGender: 'female',
    serviceType: 'ბრეკეტების კორექცია',
    doctorName: 'დოქტორი სარა მილერი',
    status: 'pending',
    date: '2023-10-23',
    time: '14:00',
    duration: '14:00 - 15:00',
    cabinet: 'კაბინეტი II',
    branch: 'leonidze',
    amount: 180
  },
  {
    id: 'APT-005',
    patientName: 'ლინდა თომპსონი',
    patientInitials: 'LT',
    patientPhone: '+1 (555) 567-8901',
    patientPersonalId: '01032098761',
    patientAge: 27,
    patientGender: 'female',
    serviceType: 'გეგმიური შემოწმება',
    doctorName: 'დოქტორი კევინ ჯანგი',
    status: 'completed',
    date: '2023-10-23',
    time: '08:00',
    duration: '08:00 - 09:00',
    cabinet: 'კაბინეტი III',
    branch: 'gorgasli',
    amount: 100
  },
  {
    id: 'APT-006',
    patientName: 'დავით ბოუი',
    patientInitials: 'DB',
    patientPhone: '+1 (555) 678-9012',
    patientPersonalId: '01025012347',
    patientAge: 55,
    patientGender: 'male',
    serviceType: 'კონსულტაცია',
    doctorName: 'დოქტორი კევინ ჯანგი',
    status: 'pending',
    date: '2023-10-23',
    time: '13:00',
    duration: '13:00 - 14:00',
    cabinet: 'კაბინეტი III',
    branch: 'gorgasli',
    amount: 80
  },

  // Appointments for Doctor Nino Abashidze profile schedule (24 მაისი, 2024)
  {
    id: 'APT-101',
    patientName: 'გიორგი მახარაძე',
    patientInitials: 'GM',
    patientPhone: '599 12 34 56',
    patientPersonalId: '01024056789',
    patientAge: 34,
    patientGender: 'male',
    serviceType: 'კბილის ექსტრაქცია',
    doctorName: 'ნინო აბაშიძე',
    status: 'active', // "გადაუდებელი / მიმდინარე"
    date: '2024-05-24',
    time: '10:00',
    duration: '10:00 - 11:00',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 320,
    note: 'სასწრაფო ექსტრაქცია'
  },
  {
    id: 'APT-102',
    patientName: 'მარიამ ბერიძე',
    patientInitials: 'MB',
    patientPhone: '555 98 76 54',
    patientPersonalId: '01019087654',
    patientAge: 28,
    patientGender: 'female',
    serviceType: 'პროფესიული ჰიგიენა',
    doctorName: 'ნინო აბაშიძე',
    status: 'completed', // "მოსული / დასრულებული"
    date: '2024-05-24',
    time: '11:30',
    duration: '11:30 - 12:30',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 150
  },
  {
    id: 'APT-103',
    patientName: 'შესვენება',
    patientInitials: 'SB',
    patientPhone: '',
    patientPersonalId: '',
    patientAge: 0,
    patientGender: 'male',
    serviceType: 'ლანჩი',
    doctorName: 'ნინო აბაშიძე',
    status: 'pending',
    date: '2024-05-24',
    time: '13:00',
    duration: '13:00 - 14:00',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 0
  },
  {
    id: 'APT-104',
    patientName: 'დავით კაპანაძე',
    patientInitials: 'DK',
    patientPhone: '577 44 33 22',
    patientPersonalId: '01025012345',
    patientAge: 52,
    patientGender: 'male',
    serviceType: 'არხების მკურნალობა',
    doctorName: 'ნინო აბაშიძე',
    status: 'pending', // "მოლოდინში"
    date: '2024-05-24',
    time: '14:30',
    duration: '14:30 - 15:30',
    cabinet: 'კაბინეტი I',
    branch: 'leonidze',
    amount: 480
  }
];

export const INITIAL_FINANCES: FinancialRecord[] = [
  {
    id: 'TX-001',
    patientName: 'რობერტ მარტინესი',
    patientInitials: 'RM',
    serviceType: 'არხის მკურნალობა',
    doctorName: 'დოქტორ სარა ჯენკინსი',
    status: 'paid',
    date: '24 ოქტ, 2023',
    amount: 1250.00
  },
  {
    id: 'TX-002',
    patientName: 'ლინდა უაითი',
    patientInitials: 'LW',
    serviceType: 'კონსულტაცია',
    doctorName: 'დოქტორ მაიკლ ჩენი',
    status: 'pending',
    date: '24 ოქტ, 2023',
    amount: 85.00
  },
  {
    id: 'TX-003',
    patientName: 'ჯეიმს ბრაუნი',
    patientInitials: 'JB',
    serviceType: 'კბილის ექსტრაქცია',
    doctorName: 'დოქტორ სარა ჯენკინსი',
    status: 'paid',
    date: '23 ოქტ, 2023',
    amount: 320.00
  },
  {
    id: 'TX-004',
    patientName: 'ემილი გრინი',
    patientInitials: 'EG',
    serviceType: 'სკალირება',
    doctorName: 'დოქტორ მაიკლ ჩენი',
    status: 'overdue',
    date: '21 ოქტ, 2023',
    amount: 150.00
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'INV-00124',
    name: 'სტომატოლოგიური იმპლანტი X-1',
    category: 'ქირურგია',
    quantity: 45,
    unit: 'ერთეული',
    status: 'in_stock',
    lastReceipt: '12 ოქტ, 2023'
  },
  {
    id: 'INV-00892',
    name: 'სტერილური ხელთათმანები (L)',
    category: 'ჰიგიენა',
    quantity: 5,
    unit: 'კოლოფი',
    status: 'low_stock',
    lastReceipt: '01 ნოე, 2023'
  },
  {
    id: 'INV-00441',
    name: 'ლიდოკაინი 2% (2მლ)',
    category: 'ანესთეზია',
    quantity: 120,
    unit: 'ამპულა',
    status: 'in_stock',
    lastReceipt: '25 ოქტ, 2023'
  },
  {
    id: 'INV-00311',
    name: 'კომპოზიტიური მასალა A2',
    category: 'რესტავრაცია',
    quantity: 0,
    unit: 'ერთეული',
    status: 'out_of_stock',
    lastReceipt: '15 სექ, 2023'
  }
];

export const INITIAL_ORDERS: RecentOrder[] = [
  {
    id: 'ORD-001',
    vendor: 'MedSupply Co.',
    status: 'on_way',
    description: 'ანესთეზიის საშუალებები (40 ერთეული)',
    expectedDate: '14 ნოე'
  },
  {
    id: 'ORD-002',
    vendor: 'DentalEquip LTD',
    status: 'processing',
    description: 'ახალი ხელსაწყოების კომპლექტი (3ც)',
    expectedDate: '18 ნოე'
  },
  {
    id: 'ORD-003',
    vendor: 'BioGlobal Pharma',
    status: 'pending',
    description: 'სტერილური მასალები',
    expectedDate: '21 ნოე'
  }
];

export const INITIAL_SHIFTS: ShiftMatrix[] = [
  {
    doctorName: 'დრ. სარა ჯენკინსი',
    role: 'ორთოდონტი',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZzQiV840bEwV5LencfGPB6eV4VqhlK2Jf-lCZiuRkoqkBGI1lgAOnRG6UGJT0KG4WLmlFdQjWQPP-bNmXmzhyl4hOJJTyiyQB1u99ZqxRcXXLkEiGWdjn-jATWAu9QI79YABT49L3zOxVMb4u7xeAbB61Bx4ZaLAWz3-r4qa7LFF6kv5O3e_GTZan1KPxxsWPQeCxqqfIOv-LlX9qVVV3l7KJ6w2aSO6IAP0jjalC4KpZqlgsxwJwcFTHtGYXQYPxY3je_Em8swc',
    schedule: { ორშ: true, სამ: true, ოთხ: false, ხუთ: true, პარ: true, შაბ: false }
  },
  {
    doctorName: 'დრ. მაიკლ ჩენი',
    role: 'ყბა-სახის ქირურგი',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvsbqyDe6eLbzuEy_akCof29I-D-ejLN9um7jUe_rr2qc3C8gnPdF8pHopVOjaYXEuIEgeyBZEUNYKRAERZ8bZ5yoj9gh9vgMWmislNMnuZMm62DUxrJ0C0J_VAxz7HkvM5FGF6FybpqsT-qJt7syYCX_Ob2KCn0CfEZykN5cC8EwiMVLlmYBsS8d_2bb7HsKkqn4_W0dXaRUe7saElP7w74VxYIWrucKH4rLN4FY2mBCG0ZXGVCPVTRAGCLcYm84ahqCVNbr1H78',
    schedule: { ორშ: false, სამ: true, ოთხ: true, ხუთ: true, პარ: false, შაბ: true }
  },
  {
    doctorName: 'დრ. ელენა როდრიგესი',
    role: 'ბავშვთა სტომატოლოგი',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGgPXhN7l-s_pz1Ll9MZPtdxKbz86EmmW8s3tiVVmn7YJ254hg3ASYvaAWZsDpMdCbss5Qwucvri_Yloe3V8wC9ZEQqNfNsavxkY-g62BYPkc5HaEys3DXSXNcuhSJercTTVbmsd4ngjrW9mW13GRvffF-3O8Hc31VyitCmhQYe6aSwED1tNgl4KKLjYv8Rmw9QOoHyuOEvRILbMOGrLDog6mpSpN3UJ1f78fvqH1brLxbbAyoP375JKZrkmDn_7pLIjchqXKDbD4',
    schedule: { ორშ: true, სამ: true, ოთხ: true, ხუთ: true, პარ: true, შაბ: true }
  },
  {
    doctorName: 'ჯეიმს დალტონი',
    role: 'ორთოდონტი',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwNDGthJMFPeS9WTfoekQpl-F-BxANbxfRUUziG57IOIBdTRWF7yL6q1knntdgwmieN9OpPelrhWUhRiB2bDiFBlUzDhUAMxyM11Kqmjy54V-TG9L4nuUDj_uOkMuZ_dlqYUII3q6JBcyUFE3i-4c5zJkDmAZSE00hEAtVExnqeRvVoCPabOKS3gkonM5Icae3yR4Gptl1z6cAskAghaLBrH44NiVFDDtYZIV6sPIsd1iZIFTrPZRh9cZ3-3e1AG-LvYIs5QD9YrE',
    schedule: { ორშ: true, სამ: false, ოთხ: true, ხუთ: false, პარ: true, შაბ: true }
  }
];

export const SHIFT_CHANGES_LOGS = [
  {
    id: 'L-1',
    text: 'დრ. მაიკლ ჩენმა გაცვალა შაბათი ოთხშაბათზე',
    subtext: 'დღეს, 09:42 AM • დადასტურებულია დირექტორის მიერ'
  },
  {
    id: 'L-2',
    text: 'ჯეიმს დალტონმა დაამატა დამატებითი პარასკევის ცვლა',
    subtext: 'გუშინ, 14:20 PM • ხელით შეტანილი'
  },
  {
    id: 'L-3',
    text: 'დრ. სარა ჯენკინსი გადაუდებელი შვებულება (ხუთ)',
    subtext: '12 ნოემბერი, 11:15 AM • მოლოდინშია ჩანაცვლება'
  }
];
