/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Home, 
  FileText, 
  AlertTriangle, 
  Coffee, 
  User, 
  Plus, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  XCircle, 
  Sparkles, 
  CreditCard, 
  QrCode, 
  ArrowRight,
  Send,
  MessageSquare,
  DollarSign,
  Phone,
  Bookmark
} from 'lucide-react';
import { StudentProfile, Complaint, GatePass, Announcement, MessMenu, FeeStructure, MessFeedback, ComplaintCategory, ComplaintPriority } from '../types';

interface StudentSimulationProps {
  student: StudentProfile;
  complaints: Complaint[];
  gatePasses: GatePass[];
  announcements: Announcement[];
  messMenu: MessMenu[];
  feeStructure: FeeStructure;
  onAddComplaint: (newComplaint: Omit<Complaint, 'id' | 'studentId' | 'studentName' | 'roomNo' | 'status' | 'dateSubmitted'>) => void;
  onAddGatePass: (newGatePass: Omit<GatePass, 'id' | 'studentId' | 'studentName' | 'roomNo' | 'status' | 'dateApplied' | 'qrCodeValue'>) => void;
  onAddFeedback: (comment: string, rating: number, type: 'Breakfast' | 'Lunch' | 'Dinner' | 'General') => void;
  onPayFees: (amount: number, paymentMode: string, description: string) => void;
}

export default function StudentSimulation({
  student,
  complaints,
  gatePasses,
  announcements,
  messMenu,
  feeStructure,
  onAddComplaint,
  onAddGatePass,
  onAddFeedback,
  onPayFees,
}: StudentSimulationProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'gatepass' | 'complaints' | 'mess' | 'profile'>('home');
  
  // States for modals
  const [showApplyPass, setShowApplyPass] = useState(false);
  const [showNewComplaint, setShowNewComplaint] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedGatePassForQR, setSelectedGatePassForQR] = useState<GatePass | null>(null);

  // Form states - Gate Pass
  const [gpType, setGpType] = useState<'Short Outing' | 'Home Leave'>('Short Outing');
  const [gpDateOut, setGpDateOut] = useState('');
  const [gpDateIn, setGpDateIn] = useState('');
  const [gpReason, setGpReason] = useState('');
  const [gpParentVerified, setGpParentVerified] = useState(false);

  // Form states - Complaint
  const [compCategory, setCompCategory] = useState<ComplaintCategory>('Plumbing');
  const [compPriority, setCompPriority] = useState<ComplaintPriority>('Medium');
  const [compTitle, setCompTitle] = useState('');
  const [compDesc, setCompDesc] = useState('');

  // Form states - Mess Feedback
  const [feedType, setFeedType] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'General'>('Lunch');
  const [feedRating, setFeedRating] = useState(5);
  const [feedComment, setFeedComment] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Form states - Payment
  const [payAmount, setPayAmount] = useState(0);
  const [payMode, setPayMode] = useState('UPI PhonePe');
  const [isPayingNow, setIsPayingNow] = useState(false);

  // Filter lists for only this student
  const myComplaints = complaints.filter(c => c.studentId === student.id);
  const myGatePasses = gatePasses.filter(g => g.studentId === student.id);

  // Get current day's menu
  const getTodayDayName = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const d = new Date();
    return days[d.getDay()];
  };
  const todayDay = getTodayDayName();
  const todayMenu = messMenu.find(m => m.day === todayDay) || messMenu[0];

  // Submission handlers
  const handleGatePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gpDateOut || !gpDateIn || !gpReason) {
      alert('Please fill out all fields.');
      return;
    }
    onAddGatePass({
      type: gpType,
      dateOut: gpDateOut.replace('T', ' '),
      dateIn: gpDateIn.replace('T', ' '),
      reason: gpReason,
      phone: student.phone
    });
    
    // reset
    setGpDateOut('');
    setGpDateIn('');
    setGpReason('');
    setGpParentVerified(false);
    setShowApplyPass(false);
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compTitle || !compDesc) {
      alert('Please enter title & description.');
      return;
    }
    onAddComplaint({
      category: compCategory,
      priority: compPriority,
      title: compTitle,
      description: compDesc
    });
    setCompTitle('');
    setCompDesc('');
    setShowNewComplaint(false);
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedComment) return;
    onAddFeedback(feedComment, feedRating, feedType);
    setFeedComment('');
    setFeedbackSuccess(true);
    setTimeout(() => setFeedbackSuccess(false), 3000);
  };

  const startPayment = () => {
    const outstanding = feeStructure.total - feeStructure.paidAmount;
    setPayAmount(outstanding > 0 ? outstanding : 0);
    setShowPayModal(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (payAmount <= 0) return;
    setIsPayingNow(true);
    setTimeout(() => {
      onPayFees(payAmount, payMode, `Simulated mobile payment of Hostel fees`);
      setIsPayingNow(false);
      setShowPayModal(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative select-none">
      
      {/* Scrollable Content Container */}
      <div className="flex-1 overflow-y-auto px-4 pb-20 pt-1">
        
        {/* TAB 1: HOME */}
        {activeTab === 'home' && (
          <div className="space-y-4 animate-fade-in">
            {/* Header / Student Welcome */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Welcome Back</span>
                <h1 className="text-xl font-bold text-slate-800 leading-tight">{student.name}</h1>
                <p className="text-xs text-slate-500 font-medium">{student.roomNo} • {student.hostelBlock}</p>
              </div>
              <img 
                src={student.avatar} 
                alt={student.name} 
                className="w-12 h-12 rounded-full border-2 border-indigo-500 object-cover shadow-sm cursor-pointer hover:scale-105 transition"
                onClick={() => setActiveTab('profile')}
              />
            </div>

            {/* Quick Digital ID Gate Pass Card */}
            <div className="bg-gradient-to-tr from-indigo-600 to-indigo-800 text-white rounded-3xl p-4 shadow-md shadow-indigo-200 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-4 translate-y-4">
                <QrCode className="w-40 h-40" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-indigo-500/50 text-[10px] font-bold text-indigo-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Digital Student Pass
                  </span>
                  <div className="mt-3">
                    <p className="text-xl font-mono font-bold tracking-wide">{student.registerNo}</p>
                    <p className="text-[11px] text-indigo-200/90 font-mono mt-1">Status: Active Resident</p>
                  </div>
                </div>
                {/* Generate direct Quick QR from student ID */}
                <button 
                  onClick={() => {
                    const activePass = myGatePasses.find(gp => gp.status === 'Approved');
                    if (activePass) {
                      setSelectedGatePassForQR(activePass);
                    } else {
                      setSelectedGatePassForQR({
                        id: 'MOCK-STU-QR',
                        studentId: student.id,
                        studentName: student.name,
                        roomNo: student.roomNo,
                        type: 'Short Outing',
                        dateOut: 'N/A',
                        dateIn: 'N/A',
                        reason: 'Virtual Identity Identification Pass',
                        status: 'Approved',
                        dateApplied: 'N/A',
                        phone: student.phone,
                        qrCodeValue: student.registerNo
                      });
                    }
                  }}
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-2xl transition flex flex-col items-center gap-1 cursor-pointer"
                >
                  <QrCode className="w-6 h-6 text-white" />
                  <span className="text-[9px] font-bold uppercase tracking-tight">Tap QR</span>
                </button>
              </div>

              {/* Mini stats at bottom of digital-card */}
              <div className="mt-5 pt-3 border-t border-indigo-500/40 grid grid-cols-3 text-center gap-2">
                <div>
                  <p className="text-[10px] text-indigo-200">Complaints</p>
                  <p className="text-sm font-bold">{myComplaints.length}</p>
                </div>
                <div>
                  <p className="text-[10px] text-indigo-200">Gate Passes</p>
                  <p className="text-sm font-bold">{myGatePasses.length}</p>
                </div>
                <div>
                  <p className="text-[10px] text-indigo-200">Balance</p>
                  <p className="text-sm font-bold">
                    {feeStructure.total - feeStructure.paidAmount > 0 ? `₹${(feeStructure.total - feeStructure.paidAmount).toLocaleString()}` : 'Nil'}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-4 gap-2">
              <button 
                onClick={() => { setShowApplyPass(true); setActiveTab('gatepass'); }}
                className="flex flex-col items-center gap-1 p-2 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 shadow-sm transition"
              >
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-700">Outing</span>
              </button>
              
              <button 
                onClick={() => { setShowNewComplaint(true); setActiveTab('complaints'); }}
                className="flex flex-col items-center gap-1 p-2 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 shadow-sm transition"
              >
                <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-700">Lodge Comp</span>
              </button>

              <button 
                onClick={() => setActiveTab('mess')}
                className="flex flex-col items-center gap-1 p-2 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 shadow-sm transition"
              >
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <Coffee className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-700">Mess Menu</span>
              </button>

              <button 
                onClick={startPayment}
                className="flex flex-col items-center gap-1 p-2 bg-white rounded-2xl border border-slate-100 hover:border-indigo-100 shadow-sm transition"
              >
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                  <CreditCard className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-700">Pay Fees</span>
              </button>
            </div>

            {/* Active Gate Pass Notice banner */}
            {myGatePasses.some(gp => gp.status === 'Pending') && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2.5">
                <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-800">Gate Pass Under Verification</h4>
                  <p className="text-[10px] text-amber-700 mt-0.5">Your request for {myGatePasses.find(gp => gp.status === 'Pending')?.type} is waiting for Warden approval.</p>
                </div>
              </div>
            )}

            {/* Announcements Segment */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Notice Board</h3>
                <span className="text-[11px] font-semibold text-slate-400">Fresh updates</span>
              </div>
              <div className="space-y-2">
                {announcements.slice(0, 2).map((ann) => (
                  <div 
                    key={ann.id} 
                    className={`p-3 rounded-2xl border ${
                      ann.important 
                        ? 'bg-rose-50/50 border-rose-100' 
                        : 'bg-white border-slate-100'
                    } shadow-sm`}
                  >
                    <div className="flex items-center gap-1">
                      {ann.important && <Sparkles className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />}
                      <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                        ann.important ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {ann.important ? 'Urgent Alert' : 'General'}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono ml-auto">{ann.date}</span>
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-800 mt-1.5">{ann.title}</h4>
                    <p className="text-[11px] text-slate-600 mt-1 leading-normal line-clamp-3">{ann.content}</p>
                    <p className="text-[9px] text-slate-400 font-medium mt-2">By: {ann.author}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Roommate details */}
            <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Roommates (H-204)</h3>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <img src={student.avatar} alt="Me" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" alt="Rahul" className="w-8 h-8 rounded-full border-2 border-white object-cover" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Rahul Sharma (CS-Section A)</p>
                  <p className="text-[10px] text-slate-500">Sharing bed space 1B. Contact: +91 98765 55566</p>
                </div>
                <button className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 ml-auto transition">
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GATE PASS */}
        {activeTab === 'gatepass' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center pt-2">
              <div>
                <h1 className="text-lg font-bold text-slate-800">Outing & Gate Passes</h1>
                <p className="text-[11px] text-slate-500">Apply or check active guard gate passes</p>
              </div>
              <button 
                onClick={() => setShowApplyPass(!showApplyPass)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Apply Pass</span>
              </button>
            </div>

            {/* Gate Pass Application Form Drawer/Block */}
            {showApplyPass && (
              <form onSubmit={handleGatePassSubmit} className="bg-white rounded-2xl p-4 border border-indigo-100 shadow-md space-y-3 animate-slide-up">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <h3 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> New Outing Request
                  </h3>
                  <button 
                    type="button" 
                    onClick={() => setShowApplyPass(false)} 
                    className="text-slate-400 hover:text-slate-600 text-xs font-extrabold p-1"
                  >
                    Cancel
                  </button>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500">Pass Type</label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => setGpType('Short Outing')}
                      className={`py-1.5 rounded-xl border text-xs font-semibold transition ${
                        gpType === 'Short Outing' 
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-600' 
                          : 'bg-slate-50 border-slate-100 text-slate-600'
                      }`}
                    >
                      Short Outing (Same Day)
                    </button>
                    <button
                      type="button"
                      onClick={() => setGpType('Home Leave')}
                      className={`py-1.5 rounded-xl border text-xs font-semibold transition ${
                        gpType === 'Home Leave' 
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-600' 
                          : 'bg-slate-50 border-slate-100 text-slate-600'
                      }`}
                    >
                      Home Leave (Multi-Day)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Departure Time</label>
                    <input 
                      type="datetime-local" 
                      value={gpDateOut} 
                      onChange={(e) => setGpDateOut(e.target.value)}
                      className="mt-1 w-full text-xs font-mono bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Expected Return</label>
                    <input 
                      type="datetime-local" 
                      value={gpDateIn} 
                      onChange={(e) => setGpDateIn(e.target.value)}
                      className="mt-1 w-full text-xs font-mono bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500">Detailed Reason</label>
                  <textarea 
                    value={gpReason} 
                    onChange={(e) => setGpReason(e.target.value)} 
                    placeholder="Provide authentic justification (e.g. visiting general store, medical appointment, home visiting)"
                    className="mt-1 w-full h-16 text-xs bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder:text-slate-400"
                  />
                </div>

                <label className="flex items-center gap-2 bg-indigo-50/50 p-2 rounded-xl border border-indigo-100 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={gpParentVerified}
                    onChange={(e) => setGpParentVerified(e.target.checked)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-[10px] text-indigo-800 font-semibold leading-snug">
                    I verify Parent Consent has been SMS logged in advance.
                  </span>
                </label>

                <button 
                  type="submit" 
                  disabled={!gpParentVerified}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Outgoing Pass Request</span>
                </button>
              </form>
            )}

            {/* List of My applied Gate Passes */}
            <div className="space-y-2.5">
              {myGatePasses.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Bookmark className="w-10 h-10 mx-auto text-slate-300 stroke-[1.5]" />
                  <p className="text-xs font-medium mt-2">No active outing passes found</p>
                </div>
              ) : (
                myGatePasses.map((pass) => (
                  <div key={pass.id} className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                          {pass.id}
                        </span>
                        <span className="text-[10px] ml-1.5 font-bold text-slate-500">
                          {pass.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {pass.status === 'Approved' && (
                          <span className="flex items-center gap-0.5 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                            <CheckCircle2 className="w-3 h-3" /> Approved
                          </span>
                        )}
                        {pass.status === 'Pending' && (
                          <span className="flex items-center gap-0.5 text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 animate-pulse">
                            <Clock className="w-3 h-3" /> Pending
                          </span>
                        )}
                        {pass.status === 'Rejected' && (
                          <span className="flex items-center gap-0.5 text-[9px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                            <XCircle className="w-3 h-3" /> Rejected
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-bold text-slate-800 mt-2.5">Reason: {pass.reason}</p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-50 text-[10px] text-slate-500">
                      <div>
                        <span className="block text-[8px] uppercase font-bold text-slate-400">Out Duration</span>
                        <span className="font-semibold text-slate-700">{pass.dateOut}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase font-bold text-slate-400">Limit Return</span>
                        <span className="font-semibold text-slate-700">{pass.dateIn}</span>
                      </div>
                    </div>

                    {/* QR Code Action for approved passes */}
                    {pass.status === 'Approved' && (
                      <div className="mt-3 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-100 transition p-2.5 rounded-xl flex items-center justify-between cursor-pointer"
                           onClick={() => setSelectedGatePassForQR(pass)}>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                            <QrCode className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-[10px] font-extrabold text-indigo-800">Digital GatePass Verified</p>
                            <p className="text-[9px] text-slate-500">Tap to present QR to gatekeeper</p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-indigo-500" />
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: COMPLAINTS */}
        {activeTab === 'complaints' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center pt-2">
              <div>
                <h1 className="text-lg font-bold text-slate-800">Support & Complaints</h1>
                <p className="text-[11px] text-slate-500">Register and monitor room maintenance logs</p>
              </div>
              <button 
                onClick={() => setShowNewComplaint(!showNewComplaint)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2 px-3 rounded-xl flex items-center gap-1 cursor-pointer transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Lodge Room Bug</span>
              </button>
            </div>

            {/* Lodge New Complaint Panel */}
            {showNewComplaint && (
              <form onSubmit={handleComplaintSubmit} className="bg-white rounded-2xl p-4 border border-rose-100 shadow-md space-y-3 animate-slide-up">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <h3 className="text-xs font-extrabold text-rose-700 uppercase tracking-widest flex items-center gap-1">
                    <AlertTriangle className="w-4 h-4 text-rose-600" /> Maintenance Report
                  </h3>
                  <button 
                    type="button" 
                    onClick={() => setShowNewComplaint(false)} 
                    className="text-slate-400 hover:text-slate-600 text-xs font-extrabold p-1"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Category</label>
                    <select 
                      value={compCategory} 
                      onChange={(e) => setCompCategory(e.target.value as ComplaintCategory)}
                      className="mt-1 w-full text-xs bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-rose-500 focus:outline-none"
                    >
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Carpentry">Carpentry</option>
                      <option value="Cleanliness">Cleanliness</option>
                      <option value="Wifi">Wifi Network</option>
                      <option value="Other">Other Issues</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Priority Level</label>
                    <select 
                      value={compPriority} 
                      onChange={(e) => setCompPriority(e.target.value as ComplaintPriority)}
                      className="mt-1 w-full text-xs bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-rose-500 focus:outline-none"
                    >
                      <option value="Low">Low (No urgency)</option>
                      <option value="Medium">Medium (Regular)</option>
                      <option value="High">High (Immediate check)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500">Brief Title</label>
                  <input 
                    type="text" 
                    value={compTitle} 
                    onChange={(e) => setCompTitle(e.target.value)} 
                    placeholder="e.g. Toilet pipeline block / Wall charger socket issue"
                    className="mt-1 w-full text-xs bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-rose-500 focus:outline-none placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500">Issue Description</label>
                  <textarea 
                    value={compDesc} 
                    onChange={(e) => setCompDesc(e.target.value)} 
                    placeholder="Provide specific description to assist warden and maintenance engineers locate the issue..."
                    className="mt-1 w-full h-16 text-xs bg-slate-50 border border-slate-100 rounded-xl p-2 focus:ring-1 focus:ring-rose-500 focus:outline-none placeholder:text-slate-400"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Ticket</span>
                </button>
              </form>
            )}

            {/* List student complaints */}
            <div className="space-y-2.5">
              {myComplaints.length === 0 ? (
                <div className="text-center py-8 text-slate-400 bg-white rounded-2xl border border-slate-100">
                  <AlertTriangle className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="text-xs font-semibold mt-2">No complaints lodged by you yet</p>
                </div>
              ) : (
                myComplaints.map((comp) => {
                  const urgent = comp.priority === 'High';
                  return (
                    <div key={comp.id} className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm relative">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[9px] font-mono font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                            {comp.id}
                          </span>
                          <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                            {comp.category}
                          </span>
                          <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                            comp.priority === 'High' ? 'bg-rose-100 text-rose-700' :
                            comp.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {comp.priority}
                          </span>
                        </div>
                        
                        <div>
                          {comp.status === 'Resolved' && (
                            <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-0.5">
                              <CheckCircle2 className="w-3 h-3" /> Resolved
                            </span>
                          )}
                          {comp.status === 'In Progress' && (
                            <span className="text-[9px] font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 flex items-center gap-0.5 animate-pulse">
                              <Clock className="w-3 h-3" /> Fix Engaged
                            </span>
                          )}
                          {comp.status === 'Pending' && (
                            <span className="text-[9px] font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 flex items-center gap-0.5">
                              <Clock className="w-3 h-3" /> Queued
                            </span>
                          )}
                        </div>
                      </div>

                      <h4 className="text-xs font-bold text-slate-800 mt-2">{comp.title}</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-normal">{comp.description}</p>
                      
                      {comp.resolutionNotes && (
                        <div className="mt-2.5 p-2 bg-slate-50 border-l-2 border-emerald-500 rounded-r-xl">
                          <p className="text-[9px] font-black uppercase text-emerald-700">Resolution Update:</p>
                          <p className="text-[10px] text-slate-600 font-medium mt-0.5 leading-snug">{comp.resolutionNotes}</p>
                        </div>
                      )}
                      
                      <div className="text-[9px] text-slate-400 font-mono mt-3 text-right">
                        Reported: {comp.dateSubmitted}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 4: MESS / FEES */}
        {activeTab === 'mess' && (
          <div className="space-y-4 animate-fade-in">
            {/* Split subtabs inside view: Mess Menu & Mess Feedback and Fees */}
            <div className="pt-1">
              <h1 className="text-lg font-extrabold text-slate-800">Mess & Fees Hub</h1>
              <p className="text-[11px] text-slate-500">Diet planner menus, ratings, outstanding billing logs</p>
            </div>

            {/* Todays Menu Card */}
            <div className="bg-amber-50/70 border border-amber-200/60 rounded-3xl p-4">
              <div className="flex items-center gap-1.5">
                <Coffee className="w-5 h-5 text-amber-600" />
                <h3 className="text-xs font-extrabold text-amber-900 uppercase tracking-wider">Today's Active Menu ({todayDay})</h3>
              </div>

              <div className="mt-3.5 space-y-2">
                <div className="bg-white rounded-xl p-2 border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-extrabold text-amber-800 w-20">Breakfast</span>
                  <span className="text-slate-600 font-medium text-right flex-1 line-clamp-2">{todayMenu.breakfast}</span>
                </div>
                <div className="bg-white rounded-xl p-2 border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-extrabold text-amber-800 w-20">Lunch</span>
                  <span className="text-slate-600 font-medium text-right flex-1 line-clamp-2">{todayMenu.lunch}</span>
                </div>
                <div className="bg-white rounded-xl p-2 border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-extrabold text-amber-800 w-20">Savoury Snack</span>
                  <span className="text-slate-600 font-medium text-right flex-1 line-clamp-2">{todayMenu.snacks}</span>
                </div>
                <div className="bg-white rounded-xl p-2 border border-slate-100 flex justify-between items-center text-xs">
                  <span className="font-extrabold text-amber-800 w-20">Dinner special</span>
                  <span className="text-slate-600 font-medium text-right flex-1 line-clamp-2">{todayMenu.dinner}</span>
                </div>
              </div>
            </div>

            {/* Mess Food Satisfaction Feedback Form */}
            <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
              <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-500" /> Submit Mess Feedback
              </h3>
              
              <form onSubmit={handleFeedbackSubmit} className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Meal Session</label>
                    <select 
                      value={feedType} 
                      onChange={(e) => setFeedType(e.target.value as any)}
                      className="mt-1 w-full text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 focus:ring-1 focus:focus:outline-none"
                    >
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                      <option value="General">General/Hygiene</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500">Food Rating: {feedRating}★</label>
                    <input 
                      type="range" 
                      min="1" 
                      max="5" 
                      step="1"
                      value={feedRating} 
                      onChange={(e) => setFeedRating(parseInt(e.target.value))}
                      className="mt-2.5 w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500">Your comments / suggestions</label>
                  <input 
                    type="text" 
                    value={feedComment} 
                    onChange={(e) => setFeedComment(e.target.value)} 
                    placeholder="e.g. chapati was hard, tea had nice cardamom aroma"
                    className="mt-1 w-full text-xs bg-slate-50 border border-slate-100 rounded-lg p-2 focus:outline-none placeholder:text-slate-400"
                  />
                </div>

                {feedbackSuccess && (
                  <p className="text-[10px] text-emerald-600 font-bold bg-emerald-50 py-1.5 px-2 rounded-lg text-center animate-fade-in">
                    Thank you! Outing anonymous feedback recorded.
                  </p>
                )}

                <button 
                  type="submit" 
                  disabled={!feedComment}
                  className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold text-[11px] py-2 rounded-xl transition cursor-pointer disabled:bg-slate-100 disabled:text-slate-400"
                >
                  Post Feedback Log
                </button>
              </form>
            </div>

            {/* Financial Fees Terminal */}
            <div className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-1.5 bg-emerald-50 text-emerald-700 text-[9px] uppercase font-black rounded-bl-xl border-l border-b border-emerald-100">
                FY26 Bills
              </div>
              <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider mb-3">Hostel Dues Ledger</h3>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl">
                  <div>
                    <span className="text-[9px] text-slate-400 block font-semibold">Total Semester Bill</span>
                    <span className="text-xs font-extrabold text-slate-700">₹{feeStructure.total.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block font-semibold">Paid Amount</span>
                    <span className="text-xs font-bold text-emerald-600">₹{feeStructure.paidAmount.toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 block font-semibold">Pending Outstanding</span>
                    <span className="text-xs font-black text-rose-600">
                      ₹{(feeStructure.total - feeStructure.paidAmount).toLocaleString()}
                    </span>
                  </div>
                </div>

                {feeStructure.total - feeStructure.paidAmount > 0 ? (
                  <button 
                    onClick={startPayment}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shadow-sm mt-1"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay Outstanding Dues</span>
                  </button>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-2.5 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="text-xs font-extrabold text-emerald-800">Fees Completed</p>
                      <p className="text-[9px] text-emerald-600">No outstanding dues for present semester cycle.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Transactions list */}
              <div className="mt-4">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-2">Recent Transactions</h4>
                <div className="space-y-1.5 max-h-24 overflow-y-auto">
                  {feeStructure.transactions.map(t => (
                    <div key={t.id} className="flex justify-between items-center text-[10px] bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                      <div>
                        <span className="font-bold text-slate-800">{t.description}</span>
                        <span className="block text-[8px] text-slate-400 font-mono">{t.date} | {t.paymentMode}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-emerald-600 font-mono">₹{t.amount.toLocaleString()}</span>
                        <span className="block text-[8px] text-slate-400 font-mono">ID: {t.id}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-4 animate-fade-in text-slate-700">
            <div className="text-center pt-4">
              <img 
                src={student.avatar} 
                alt={student.name} 
                className="w-20 h-20 rounded-full border-4 border-white shadow-md mx-auto object-cover"
              />
              <h2 className="text-base font-bold text-slate-800 mt-2">{student.name}</h2>
              <span className="text-[10px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">
                Room No: {student.roomNo} ({student.hostelBlock})
              </span>
            </div>

            {/* Profile Data Points card */}
            <div className="bg-white rounded-2xl p-4.5 border border-slate-100 shadow-sm space-y-3.5">
              <div>
                <span className="block text-[8px] uppercase font-extrabold text-slate-400 mb-0.5">Registration Number</span>
                <span className="text-xs font-extrabold text-slate-800 font-mono">{student.registerNo}</span>
              </div>
              <div className="h-px bg-slate-100"></div>
              
              <div>
                <span className="block text-[8px] uppercase font-extrabold text-slate-400 mb-0.5">Department / Cohort</span>
                <span className="text-xs font-bold text-slate-800">{student.dept}</span>
              </div>
              <div className="h-px bg-slate-100"></div>

              <div>
                <span className="block text-[8px] uppercase font-extrabold text-slate-400 mb-0.5">Contact Number</span>
                <span className="text-xs font-bold text-slate-800">{student.phone}</span>
              </div>
              <div className="h-px bg-slate-100"></div>

              <div>
                <span className="block text-[8px] uppercase font-extrabold text-slate-400 mb-0.5">Emergency Parent Contact</span>
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {student.parentPhone}
                </span>
              </div>
            </div>

            {/* Helpline and Contact block */}
            <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-3.5">
              <h4 className="text-xs font-bold text-indigo-900 uppercase">Hostel Helpdesk</h4>
              <p className="text-[10px] text-indigo-700 mt-0.5">Need help or keys replacement? Contact Administration desk immediately.</p>
              
              <div className="mt-3 space-y-1.5 text-[11px] font-semibold text-slate-700">
                <div className="bg-white p-1.5 rounded-lg border border-indigo-50 flex justify-between">
                  <span>Warden Office Unit-4</span>
                  <span className="font-mono text-indigo-600">+91 11-443210</span>
                </div>
                <div className="bg-white p-1.5 rounded-lg border border-indigo-50 flex justify-between">
                  <span>Medical Clinic (24 Hrs)</span>
                  <span className="font-mono text-indigo-600">+91 11-889421</span>
                </div>
                <div className="bg-white p-1.5 rounded-lg border border-indigo-50 flex justify-between">
                  <span>Security Guard Gate</span>
                  <span className="font-mono text-indigo-600">+91 11-778841</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* BOTTOM SIMULATED PHONE TAB BAR */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex justify-around items-center px-4 z-40">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer p-2 transition ${
            activeTab === 'home' ? 'text-indigo-600 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px]">Home</span>
        </button>

        <button 
          onClick={() => setActiveTab('gatepass')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer p-2 transition ${
            activeTab === 'gatepass' ? 'text-indigo-600 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <div className="relative">
            <FileText className="w-5 h-5" />
            {myGatePasses.some(g => g.status === 'Pending') && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 w-2.5 h-2.5 rounded-full border border-white"></span>
            )}
          </div>
          <span className="text-[9px]">GatePass</span>
        </button>

        <button 
          onClick={() => setActiveTab('complaints')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer p-2 relative bottom-3 bg-slate-950 text-white rounded-full p-2.5 shadow-md hover:scale-105 transition`}
        >
          <Plus className="w-5 h-5 text-white" />
          {/* Floating plus action */}
        </button>

        <button 
          onClick={() => setActiveTab('mess')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer p-2 transition ${
            activeTab === 'mess' ? 'text-indigo-600 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <Coffee className="w-5 h-5" />
          <span className="text-[9px]">Mess/Fees</span>
        </button>

        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-0.5 cursor-pointer p-2 transition ${
            activeTab === 'profile' ? 'text-indigo-600 scale-105 font-bold' : 'text-slate-400 hover:text-slate-600'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[9px]">Profile</span>
        </button>
      </div>

      {/* QUICK FLOATING MODEL FOR QR ENLARGEMENT */}
      {selectedGatePassForQR && (
        <div 
          className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-6 animate-fade-in"
          onClick={() => setSelectedGatePassForQR(null)}
        >
          <div 
            className="bg-white rounded-3xl p-5 w-full max-w-sm text-center relative shadow-xl border border-slate-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold">
                {selectedGatePassForQR.id}
              </span>
              <button 
                onClick={() => setSelectedGatePassForQR(null)}
                className="text-slate-400 hover:text-slate-600 font-bold text-sm bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-lg transition"
              >
                Close
              </button>
            </div>

            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest block mb-1">
              GUARD GATESCANNER QR CODE
            </span>
            <p className="text-sm font-bold text-slate-800 tracking-tight">{selectedGatePassForQR.studentName}</p>
            <p className="text-xs text-slate-500">{selectedGatePassForQR.roomNo} • {selectedGatePassForQR.type}</p>

            {/* Geometric Vector Mock QR Code */}
            <div className="w-48 h-48 mx-auto my-5 bg-indigo-50 rounded-2xl flex items-center justify-center relative shadow-inner p-3 border border-indigo-100">
              <div className="absolute inset-1.5 border-2 border-indigo-300 border-dashed rounded-xl pointer-events-none opacity-40"></div>
              {/* Dynamic Scanning Laser effect */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-500 shadow-[0_0_10px_#10b981] animate-bounce"></div>
              
              <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-950 fill-current opacity-95">
                {/* Visual Representation of QR blocks */}
                <rect x="5" y="5" width="20" height="20" rx="3" />
                <rect x="75" y="5" width="20" height="20" rx="3" />
                <rect x="5" y="75" width="20" height="20" rx="3" />
                
                <rect x="10" y="10" width="10" height="10" fill="white" rx="1.5" />
                <rect x="80" y="10" width="10" height="10" fill="white" rx="1.5" />
                <rect x="10" y="80" width="10" height="10" fill="white" rx="1.5" />
                
                {/* Randomly styled geometric spots matching classic high-tech QR */}
                <rect x="35" y="5" width="10" height="10" />
                <rect x="50" y="15" width="15" height="5" />
                <rect x="35" y="30" width="10" height="20" />
                <rect x="5" y="35" width="15" height="10" />
                <rect x="55" y="35" width="15" height="15" />
                <rect x="10" y="50" width="5" height="15" />
                <rect x="25" y="60" width="20" height="10" />
                <rect x="25" y="20" width="5" height="5" />
                
                <rect x="75" y="35" width="20" height="10" />
                <rect x="85" y="55" width="10" height="15" />
                <rect x="65" y="75" width="10" height="15" />
                <rect x="50" y="80" width="10" height="5" />
                <rect x="35" y="85" width="10" height="10" />
                
                <rect x="12" y="12" width="6" height="6" />
                <rect x="82" y="12" width="6" height="6" />
                <rect x="12" y="82" width="6" height="6" />
                
                {/* Small Center Shield element */}
                <rect x="44" y="44" width="12" height="12" fill="#4f46e5" rx="3" />
                <circle cx="50" cy="50" r="3" fill="white" />
              </svg>
            </div>

            <p className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 py-1.5 px-3 rounded-xl select-all">
              {selectedGatePassForQR.qrCodeValue}
            </p>
            <p className="text-[9px] text-emerald-600 font-extrabold mt-2 flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verifiable Security Code Match Status: VALID</span>
            </p>
          </div>
        </div>
      )}

      {/* QUICK FLOATING MODEL FOR FEE PAYMENT PROCESS */}
      {showPayModal && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-5 w-full max-w-sm relative shadow-xl border border-slate-100">
            <div className="flex justify-between items-center border-b border-slate-100 pb-2 mb-4">
              <h3 className="text-xs font-black text-emerald-800 uppercase flex items-center gap-1">
                <CreditCard className="w-4 h-4 text-emerald-600" /> Secure Payment Gateway
              </h3>
              <button 
                disabled={isPayingNow}
                onClick={() => setShowPayModal(false)}
                className="text-slate-400 hover:text-slate-600 font-extrabold text-xs"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div>
                <label className="text-[9px] uppercase font-black text-slate-400 block mb-0.5">Undergrad Resident Student</label>
                <p className="text-xs font-bold text-slate-800">{student.name} ({student.registerNo})</p>
              </div>

              <div>
                <label className="text-[9px] uppercase font-black text-slate-400 block mb-1">Select UPI / Bank Mode</label>
                <select
                  value={payMode}
                  onChange={(e) => setGpReason && setPayMode(e.target.value)}
                  className="w-full text-xs font-semibold bg-slate-50 border border-slate-100 rounded-xl p-2.5 focus:outline-none"
                >
                  <option value="UPI (Google Pay)">Google Pay Mobile UPI</option>
                  <option value="UPI (PhonePe)">PhonePe Direct UPI</option>
                  <option value="HDFC Net Banking">HDFC Integrated NetBanking</option>
                  <option value="State Bank of India Account">SBI NetBanking portal</option>
                  <option value="Visa/Mastercard Credit Card">Secure Debit/Credit Card</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] uppercase font-black text-slate-400 block mb-1">Enter Custom Payment Amount</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-slate-400 font-bold text-xs">₹</span>
                  </div>
                  <input 
                    type="number" 
                    max={feeStructure.total - feeStructure.paidAmount}
                    min="1"
                    value={payAmount} 
                    onChange={(e) => setPayAmount(parseInt(e.target.value) || 0)}
                    className="w-full font-mono text-sm font-bold pl-7 pr-3 bg-slate-50 border border-slate-100 rounded-xl py-2 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5 px-0.5">
                  <span>Balance Outstanding:</span>
                  <span className="font-bold text-slate-700">₹{(feeStructure.total - feeStructure.paidAmount).toLocaleString()}</span>
                </div>
              </div>

              {isPayingNow ? (
                <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl border border-emerald-100 flex flex-col items-center gap-2">
                  <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-[10px] font-bold">Contacting banking central gateway...</span>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={payAmount <= 0}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-100 disabled:text-slate-400 text-white font-extrabold text-xs py-2.5 rounded-xl transition cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Verify and Pay ₹{payAmount.toLocaleString()}</span>
                </button>
              )}
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
