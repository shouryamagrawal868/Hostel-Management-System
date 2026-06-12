/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StudentProfile, Room, Complaint, GatePass, MessMenu, Announcement, FeeStructure, MessFeedback } from './types';

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'STU001',
    name: 'Amit Patel',
    email: 'amit.patel@college.edu',
    registerNo: 'REG-2026-0892',
    phone: '+91 98765 43210',
    parentPhone: '+91 91234 56789',
    dept: 'Computer Science (B.Tech, Year 3)',
    roomNo: 'H-204',
    floor: 2,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    hostelBlock: 'Aryabhata Block-A'
  },
  {
    id: 'STU002',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@college.edu',
    registerNo: 'REG-2026-0412',
    phone: '+91 98765 11122',
    parentPhone: '+91 91234 33344',
    dept: 'Electronics & Communication',
    roomNo: 'H-108',
    floor: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    hostelBlock: 'Kalpana Chawla Block-B'
  },
  {
    id: 'STU003',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@college.edu',
    registerNo: 'REG-2026-0775',
    phone: '+91 98765 55566',
    parentPhone: '+91 91234 77788',
    dept: 'Mechanical Engineering',
    roomNo: 'H-204',
    floor: 2,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    hostelBlock: 'Aryabhata Block-A'
  },
  {
    id: 'STU004',
    name: 'Anjali Menon',
    email: 'anjali.menon@college.edu',
    registerNo: 'REG-2026-1102',
    phone: '+91 98765 99900',
    parentPhone: '+91 91234 88877',
    dept: 'Information Technology',
    roomNo: 'H-302',
    floor: 3,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    hostelBlock: 'Kalpana Chawla Block-B'
  }
];

export const INITIAL_ROOMS: Room[] = [
  { roomNo: 'H-101', floor: 1, type: 'Four Share', capacity: 4, occupied: 3, occupiedBy: ['REG-2026-0312', 'REG-2026-0567', 'REG-2026-0812'], status: 'Available' },
  { roomNo: 'H-102', floor: 1, type: 'Four Share', capacity: 4, occupied: 4, occupiedBy: ['REG-2026-0901', 'REG-2026-0902', 'REG-2026-0903', 'REG-2026-0904'], status: 'Full' },
  { roomNo: 'H-108', floor: 1, type: 'Double Share', capacity: 2, occupied: 1, occupiedBy: ['REG-2026-0412'], status: 'Available' },
  { roomNo: 'H-201', floor: 2, type: 'Single', capacity: 1, occupied: 1, occupiedBy: ['REG-2026-1021'], status: 'Full' },
  { roomNo: 'H-202', floor: 2, type: 'Single', capacity: 1, occupied: 0, occupiedBy: [], status: 'Available' },
  { roomNo: 'H-204', floor: 2, type: 'Double Share', capacity: 2, occupied: 2, occupiedBy: ['REG-2026-0892', 'REG-2026-0775'], status: 'Full' },
  { roomNo: 'H-301', floor: 3, type: 'Double Share', capacity: 2, occupied: 0, occupiedBy: [], status: 'Available' },
  { roomNo: 'H-302', floor: 3, type: 'Double Share', capacity: 2, occupied: 1, occupiedBy: ['REG-2026-1102'], status: 'Available' },
  { roomNo: 'H-305', floor: 3, type: 'Four Share', capacity: 4, occupied: 0, occupiedBy: [], status: 'Maintenance' }
];

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'CMP-8812',
    studentId: 'STU001',
    studentName: 'Amit Patel',
    roomNo: 'H-204',
    category: 'Wifi',
    priority: 'Medium',
    title: 'Extremely slow speed in Room 204',
    description: 'The hostel wifi signal is very weak on the second floor corner rooms, especially after 8 PM. It takes minutes to load lecture videos.',
    status: 'In Progress',
    dateSubmitted: '2026-06-09',
    resolutionNotes: 'Warden requested tech desk to reboot Router BlockA-2F.'
  },
  {
    id: 'CMP-2104',
    studentId: 'STU001',
    studentName: 'Amit Patel',
    roomNo: 'H-204',
    category: 'Plumbing',
    priority: 'High',
    title: 'Water leaking from basin tap',
    description: 'The sink tap in Room 204 does not turn off fully. It is dripping water constantly and wasting significant resource.',
    status: 'Pending',
    dateSubmitted: '2026-06-11'
  },
  {
    id: 'CMP-4431',
    studentId: 'STU002',
    studentName: 'Sneha Reddy',
    roomNo: 'H-108',
    category: 'Electrical',
    priority: 'High',
    title: 'Study lamp wall socket short circuit sparks',
    description: 'When plugging into the left wall socket, there are minor sparks. The board is loose.',
    status: 'Resolved',
    dateSubmitted: '2026-06-06',
    resolutionNotes: 'Electrician checked the circuit board, re-wired the socket connection, and fully secured the switchboard.'
  },
  {
    id: 'CMP-7714',
    studentId: 'STU003',
    studentName: 'Rahul Sharma',
    roomNo: 'H-204',
    category: 'Cleanliness',
    priority: 'Low',
    title: 'Hallway dustbins overflow',
    description: 'Daily corridor cleaning staff misses the dustbin at the end of Corridor A. Kindly ensure weekly cleanings.',
    status: 'Resolved',
    dateSubmitted: '2026-06-05',
    resolutionNotes: 'Instructions passed to housekeeping supervisor to clear corridor dustbins twice daily.'
  }
];

export const INITIAL_GATE_PASSES: GatePass[] = [
  {
    id: 'GP-9081',
    studentId: 'STU001',
    studentName: 'Amit Patel',
    roomNo: 'H-204',
    type: 'Short Outing',
    dateOut: '2026-06-11 16:30',
    dateIn: '2026-06-11 20:30',
    reason: 'To visit local general store and buy textbooks for upcoming semester exams.',
    status: 'Approved',
    dateApplied: '2026-06-11 10:15',
    phone: '+91 98765 43210',
    qrCodeValue: 'GP-VALID-AMIT-20260611',
    actionDate: '2026-06-11 11:00'
  },
  {
    id: 'GP-4412',
    studentId: 'STU001',
    studentName: 'Amit Patel',
    roomNo: 'H-204',
    type: 'Home Leave',
    dateOut: '2026-06-15 08:00',
    dateIn: '2026-06-18 21:00',
    reason: 'Family gathering / Sister’s wedding ceremony in home town.',
    status: 'Pending',
    dateApplied: '2026-06-11 14:02',
    phone: '+91 98765 43210',
    qrCodeValue: 'GP-PENDING-AMIT-2491'
  },
  {
    id: 'GP-1123',
    studentId: 'STU002',
    studentName: 'Sneha Reddy',
    roomNo: 'H-108',
    type: 'Short Outing',
    dateOut: '2026-06-10 15:00',
    dateIn: '2026-06-10 18:30',
    reason: 'Dentist consultation appointment in city center clinic.',
    status: 'Approved',
    dateApplied: '2026-06-10 09:00',
    phone: '+91 98765 11122',
    qrCodeValue: 'GP-VALID-SNEHA-20260610',
    actionDate: '2026-06-10 09:30'
  }
];

export const WEEKLY_MESS_MENU: MessMenu[] = [
  {
    day: 'Monday',
    breakfast: 'Idli, Sambar, Coconut Chutney, Coffee/Tea',
    lunch: 'Roti, Dal Tadka, Paneer Butter Masala, Rice, Salad, Curd',
    snacks: 'Samosa, Hot Masala Tea',
    dinner: 'Jeera Rice, Chana Masala, Mixed Veg, Chapati, Kheer'
  },
  {
    day: 'Tuesday',
    breakfast: 'Aloo Paratha, Butter, Green Chutney, Tea/Milk',
    lunch: 'Roti, Veg Kadai, Rajma Kidney Beans, Steamed Rice, Butter Milk',
    snacks: 'Veg Cutlet, Tea/Green Tea',
    dinner: 'Egg Curry (or Veg Kofta), Plain Dal, Steamed Rice, Chapati, Fruit'
  },
  {
    day: 'Wednesday',
    breakfast: 'Puri Sagu, Pickle, Fruit Salad, Tea/Milk',
    lunch: 'Veg Pulav, Curd Rice, Aloo Jeera dry, Pickle, Papad',
    snacks: 'Onion Pakoda, Filter Coffee',
    dinner: 'Roti, Paneer Do Pyaza, Yellow Dal, Boondi Raita, Gulab Jamun'
  },
  {
    day: 'Thursday',
    breakfast: 'Poha with Sev, Sprouts, Lemon slices, Chai/Coffee',
    lunch: 'Butter Roti, Bhindi Masala, Dal Fry, Jeera Rice, Curd',
    snacks: 'Bread Butter Toast, Hot Milk/Tea',
    dinner: 'Veg Biryani, Salan, Raita, Onion salad, Ice cream'
  },
  {
    day: 'Friday',
    breakfast: 'Masala Dosa, Tomato Chutney, Sambar, Coffee/Milk',
    lunch: 'Chapati, Soyabean curry, Moong Dal, Lemon Rice, Raita',
    snacks: 'Aloo Bonda, Tea',
    dinner: 'Roti, Dum Aloo, Chicken Masala (or Paneer Bhurji), Rice, Halwa'
  },
  {
    day: 'Saturday',
    breakfast: 'Bread Omelette / Sandwich, jam, Milk/Tea',
    lunch: 'Veg Fried Rice, Gobhi Manchurian, Chinese spring roll, fruit juice',
    snacks: 'Biscuits, Tea',
    dinner: 'Poori, Chole Masala, Veg Pulao, Gulab Jamun'
  },
  {
    day: 'Sunday',
    breakfast: 'Chole Bhature, Sweet Lassi, Brewed Coffee',
    lunch: 'Special Shahi Paneer, Butter Naan, Veg Pulao, Papad, Salad, Curd',
    snacks: 'Bhel Puri / Chat, Juice',
    dinner: 'Simple Roti, Moong Dal, Steamed Rice, Pickle, Banana'
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ANN-203',
    title: 'Hostel Maintenance Shutdown & Water Supply schedule',
    content: 'Please note there will be overhead water tank maintenance on 14th June (Sunday) from 9:00 AM to 1:00 PM. Hot water supply for showers will be restricted during these hours. Kindly store sufficient water if needed for urgent use.',
    date: '2026-06-11 08:30',
    author: 'Chief Warden (Dr. V. K. Gupta)',
    important: true
  },
  {
    id: 'ANN-198',
    title: 'Discipline and Late-In Rules Alert',
    content: 'Students must strictly register biometrics at the campus main gate before 9:30 PM. For girls and boys hostels alike, late-in without prior verified app Gate Pass will trigger automatic SMS notifications to registered guardian numbers.',
    date: '2026-06-08',
    author: 'Warden Office',
    important: true
  },
  {
    id: 'ANN-155',
    title: 'Special Feast Meal on Wednesday Evening',
    content: 'In celebration of completion of the college Annual Research Fest, the Mess Committee has organized a grand special North Indian feast dinner this Wednesday from 7:30 PM onwards. Enjoy!',
    date: '2026-06-07',
    author: 'Student Mess Representative',
    important: false
  }
];

export const INITIAL_FEE_STRUCTURE: FeeStructure = {
  semester: 'Semester 5 (Academic Year 2026)',
  hostelFee: 45000,
  messFee: 18000,
  cautionDeposit: 5000,
  total: 68000,
  paidAmount: 50000,
  dueDate: '2026-06-30',
  transactions: [
    {
      id: 'TXN-99824',
      amount: 40000,
      date: '2026-05-15 11:20',
      status: 'Completed',
      paymentMode: 'UPI (GPay)',
      referenceNo: 'UPI20260515991823',
      description: 'Hostel Admission Fee Installment 1'
    },
    {
      id: 'TXN-99931',
      amount: 10000,
      date: '2026-05-16 10:45',
      status: 'Completed',
      paymentMode: 'Net Banking',
      referenceNo: 'SBI20260516773210',
      description: 'First Mess Deposit'
    }
  ]
};

export const INITIAL_FEEDBACK: MessFeedback[] = [
  { id: 'FB001', studentName: 'Amit Patel', rating: 4, comment: 'Puri Sagu was crispy and delicious!', date: '2026-06-10', type: 'Breakfast' },
  { id: 'FB002', studentName: 'Sneha Reddy', rating: 3, comment: 'Paneer Butter Masala was a bit too oily.', date: '2026-06-09', type: 'Lunch' },
  { id: 'FB003', studentName: 'Anjali Menon', rating: 5, comment: 'Loved the Biryani on Thursday!', date: '2026-06-11', type: 'Dinner' }
];
