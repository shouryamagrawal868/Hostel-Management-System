/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  registerNo: string;
  phone: string;
  parentPhone: string;
  dept: string;
  roomNo: string;
  floor: number;
  avatar: string;
  hostelBlock: string;
}

export interface Room {
  roomNo: string;
  floor: number;
  type: 'Single' | 'Double Share' | 'Four Share';
  capacity: number;
  occupied: number;
  occupiedBy: string[]; // List of student registerNos
  status: 'Full' | 'Available' | 'Maintenance';
}

export type ComplaintCategory = 'Plumbing' | 'Electrical' | 'Carpentry' | 'Cleanliness' | 'Wifi' | 'Other';
export type ComplaintPriority = 'Low' | 'Medium' | 'High';
export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  roomNo: string;
  category: ComplaintCategory;
  priority: ComplaintPriority;
  title: string;
  description: string;
  status: ComplaintStatus;
  dateSubmitted: string;
  resolutionNotes?: string;
}

export type GatePassType = 'Short Outing' | 'Home Leave';
export type GatePassStatus = 'Pending' | 'Approved' | 'Rejected';

export interface GatePass {
  id: string;
  studentId: string;
  studentName: string;
  roomNo: string;
  type: GatePassType;
  dateOut: string;
  dateIn: string;
  reason: string;
  status: GatePassStatus;
  dateApplied: string;
  phone: string;
  qrCodeValue: string;
  actionDate?: string;
}

export interface MessMenu {
  day: string;
  breakfast: string;
  lunch: string;
  snacks: string;
  dinner: string;
}

export interface MessFeedback {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'General';
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  important: boolean;
}

export interface Transaction {
  id: string;
  amount: number;
  date: string;
  status: 'Completed' | 'Pending' | 'Failed';
  paymentMode: string;
  referenceNo: string;
  description: string;
}

export interface FeeStructure {
  semester: string;
  hostelFee: number;
  messFee: number;
  cautionDeposit: number;
  total: number;
  paidAmount: number;
  dueDate: string;
  transactions: Transaction[];
}
