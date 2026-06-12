/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  INITIAL_STUDENTS, 
  INITIAL_ROOMS, 
  INITIAL_COMPLAINTS, 
  INITIAL_GATE_PASSES, 
  WEEKLY_MESS_MENU, 
  INITIAL_ANNOUNCEMENTS, 
  INITIAL_FEE_STRUCTURE, 
  INITIAL_FEEDBACK 
} from './data';
import { StudentProfile, Room, Complaint, GatePass, Announcement, FeeStructure, MessFeedback, ComplaintStatus } from './types';
import PhoneSimulatorFrame from './components/PhoneSimulatorFrame';
import StudentSimulation from './components/StudentSimulation';
import WardenDashboard from './components/WardenDashboard';
import { Sparkles, Phone, Monitor, Split, Eye, Layers, Milestone } from 'lucide-react';

export default function App() {
  // Main Databases (States)
  const [students, setStudents] = useState<StudentProfile[]>(INITIAL_STUDENTS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [gatePasses, setGatePasses] = useState<GatePass[]>(INITIAL_GATE_PASSES);
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [feedback, setFeedback] = useState<MessFeedback[]>(INITIAL_FEEDBACK);
  const [feeStructure, setFeeStructure] = useState<FeeStructure>(INITIAL_FEE_STRUCTURE);

  // Presentational Controls
  const [activeStudentId, setActiveStudentId] = useState<string>('STU001'); // Amit Patel default
  const [presentationLayout, setPresentationLayout] = useState<'split' | 'phone-only' | 'warden-only'>('split');

  // Active student object helper
  const activeStudent = students.find(s => s.id === activeStudentId) || students[0];

  // ==========================================
  // STUDENT INTERACTIONS
  // ==========================================
  
  // Submit new Complaint
  const handleAddComplaint = (newComp: Omit<Complaint, 'id' | 'studentId' | 'studentName' | 'roomNo' | 'status' | 'dateSubmitted'>) => {
    const freshComplaint: Complaint = {
      ...newComp,
      id: `CMP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      roomNo: activeStudent.roomNo || 'Unassigned',
      status: 'Pending',
      dateSubmitted: new Date().toISOString().split('T')[0]
    };
    setComplaints(prev => [freshComplaint, ...prev]);
  };

  // Submit new Gate Pass Outing request
  const handleAddGatePass = (newPass: Omit<GatePass, 'id' | 'studentId' | 'studentName' | 'roomNo' | 'status' | 'dateApplied' | 'qrCodeValue'>) => {
    const randomKey = Math.floor(1000 + Math.random() * 9000);
    const freshPass: GatePass = {
      ...newPass,
      id: `GP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: activeStudent.id,
      studentName: activeStudent.name,
      roomNo: activeStudent.roomNo || 'Unassigned',
      status: 'Pending',
      dateApplied: new Date().toISOString().replace('T', ' ').substring(0, 16),
      qrCodeValue: `GP-PENDING-${activeStudent.name.toUpperCase().split(' ')[0]}-${randomKey}`
    };
    setGatePasses(prev => [freshPass, ...prev]);
  };

  // Submit Mess satisfaction feedback
  const handleAddFeedback = (comment: string, rating: number, type: 'Breakfast' | 'Lunch' | 'Dinner' | 'General') => {
    const freshFeedback: MessFeedback = {
      id: `FB-${Math.floor(100 + Math.random() * 900)}`,
      studentName: activeStudent.name,
      comment,
      rating,
      type,
      date: new Date().toISOString().split('T')[0]
    };
    setFeedback(prev => [freshFeedback, ...prev]);
  };

  // Mock Pay Fees processing
  const handlePayFees = (amount: number, paymentMode: string, description: string) => {
    const txnId = `TXN-${Math.floor(90000 + Math.random() * 9999)}`;
    const randomRefNo = `UPI${Date.now().toString().substring(5)}`;

    const newTxn = {
      id: txnId,
      amount,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Completed' as const,
      paymentMode,
      referenceNo: randomRefNo,
      description
    };

    setFeeStructure(prev => ({
      ...prev,
      paidAmount: Math.min(prev.total, prev.paidAmount + amount),
      transactions: [newTxn, ...prev.transactions]
    }));
  };


  // ==========================================
  // WARDEN / ADMIN INTERACTIONS
  // ==========================================

  // Approve Gate Pass Outing
  const handleApproveGatePass = (id: string) => {
    setGatePasses(p => p.map(pass => {
      if (pass.id === id) {
        const studentFirstName = pass.studentName.toUpperCase().split(' ')[0];
        return {
          ...pass,
          status: 'Approved',
          qrCodeValue: `GP-VALID-${studentFirstName}-${Date.now().toString().substring(7)}`,
          actionDate: new Date().toISOString().replace('T', ' ').substring(0, 16)
        };
      }
      return pass;
    }));
  };

  // Reject Gate Pass Outing
  const handleRejectGatePass = (id: string) => {
    setGatePasses(p => p.map(pass => {
      if (pass.id === id) {
        return {
          ...pass,
          status: 'Rejected',
          actionDate: new Date().toISOString().replace('T', ' ').substring(0, 11)
        };
      }
      return pass;
    }));
  };

  // Update complaint ticket status (e.g. In Progress or Dispatch Resolved with description)
  const handleUpdateComplaintStatus = (id: string, status: 'Pending' | 'In Progress' | 'Resolved', resolutionNotes?: string) => {
    setComplaints(c => c.map(comp => {
      if (comp.id === id) {
        return {
          ...comp,
          status,
          resolutionNotes: resolutionNotes || comp.resolutionNotes
        };
      }
      return comp;
    }));
  };

  // Publish direct Broadcaster Notification announcement
  const handleAddAnnouncement = (title: string, content: string, important: boolean, author: string) => {
    const freshNotice: Announcement = {
      id: `ANN-${Math.floor(200 + Math.random() * 799)}`,
      title,
      content,
      important,
      author,
      date: new Date().toLocaleString()
    };
    setAnnouncements(prev => [freshNotice, ...prev]);
  };

  // Reallocate/Assign Room
  const handleReallocateRoom = (studentId: string, targetRoomNo: string) => {
    const targetStudent = students.find(s => s.id === studentId);
    if (!targetStudent) return;
    const oldRoomNo = targetStudent.roomNo;

    // Update students state
    setStudents(prevStudents => prevStudents.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          roomNo: targetRoomNo,
          floor: parseInt(targetRoomNo.replace('H-', '').substring(0, 1)) || 1
        };
      }
      return s;
    }));

    // Update rooms state
    setRooms(prevRooms => prevRooms.map(room => {
      let nextOcc = room.occupied;
      let nextOccBy = [...room.occupiedBy];

      // Remove from old room occupants list
      if (room.roomNo === oldRoomNo) {
        nextOccBy = nextOccBy.filter(regNo => regNo !== targetStudent.registerNo);
        nextOcc = Math.max(0, nextOcc - 1);
      }

      // Add to target room occupants list
      if (room.roomNo === targetRoomNo) {
        if (!nextOccBy.includes(targetStudent.registerNo)) {
          nextOccBy.push(targetStudent.registerNo);
          nextOcc = Math.min(room.capacity, nextOcc + 1);
        }
      }

      return {
        ...room,
        occupied: nextOcc,
        occupiedBy: nextOccBy,
        status: nextOcc === room.capacity ? 'Full' : 'Available'
      };
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-sans select-none antialiased">
      
      {/* Dynamic Top Presentation Controller & Guide Rail */}
      <div className="bg-slate-950 text-white px-6 py-3 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-xl">
            <Milestone className="w-5 h-5 text-indigo-100" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wide uppercase flex items-center gap-1.5">
              <span>Final Year Project Evaluator Panel</span>
              <span className="text-[10px] bg-indigo-500/20 text-indigo-300 font-bold px-1.5 py-0.5 rounded border border-indigo-500/30 font-mono">GRADE A+ PROTOTYPE</span>
            </h1>
            <p className="text-[10.5px] text-slate-400 font-medium">Topic: Android Hostel Management System App with Multi-Role Web Sync Console</p>
          </div>
        </div>

        {/* Demo layout switcher tools */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Active Profile Toggle for Phone */}
          <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-1 rounded-xl border border-slate-800 text-xs">
            <span className="text-[10.5px] font-bold text-slate-400">Student Profile:</span>
            <select 
              value={activeStudentId} 
              onChange={(e) => setActiveStudentId(e.target.value)} 
              className="text-[11px] font-bold text-indigo-300 bg-slate-900 border-none outline-none focus:ring-0 cursor-pointer"
            >
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.roomNo || 'Unassigned'})
                </option>
              ))}
            </select>
          </div>

          <div className="h-4 w-px bg-slate-800 hidden md:block"></div>

          {/* Presentation Mode switcher buttons */}
          <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-xl border border-slate-800 text-xs">
            <button 
              onClick={() => setPresentationLayout('split')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                presentationLayout === 'split' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Split className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Split Screen Play</span>
            </button>
            
            <button 
              onClick={() => setPresentationLayout('phone-only')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                presentationLayout === 'phone-only' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Android View</span>
            </button>

            <button 
              onClick={() => setPresentationLayout('warden-only')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition ${
                presentationLayout === 'warden-only' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Warden Web Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sandbox Window holding dynamic content layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* PRESENTATION: SPLIT VIEW LAYOUT */}
        {presentationLayout === 'split' && (
          <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 overflow-hidden bg-slate-950">
            {/* Left simulated side columns for Phone Device */}
            <div className="col-span-1 xl:col-span-4 p-4 flex items-center justify-center border-b xl:border-b-0 xl:border-r border-slate-800 bg-slate-900/60 overflow-y-auto">
              <PhoneSimulatorFrame studentName={activeStudent.name}>
                <StudentSimulation 
                  student={activeStudent}
                  complaints={complaints}
                  gatePasses={gatePasses}
                  announcements={announcements}
                  messMenu={WEEKLY_MESS_MENU}
                  feeStructure={feeStructure}
                  onAddComplaint={handleAddComplaint}
                  onAddGatePass={handleAddGatePass}
                  onAddFeedback={handleAddFeedback}
                  onPayFees={handlePayFees}
                />
              </PhoneSimulatorFrame>
            </div>

            {/* Right Desktop Portal Column */}
            <div className="col-span-1 xl:col-span-8 flex flex-col bg-slate-50 overflow-hidden">
              <WardenDashboard 
                students={students}
                rooms={rooms}
                complaints={complaints}
                gatePasses={gatePasses}
                announcements={announcements}
                feedback={feedback}
                feeStructures={feeStructure}
                onApproveGatePass={handleApproveGatePass}
                onRejectGatePass={handleRejectGatePass}
                onUpdateComplaintStatus={handleUpdateComplaintStatus}
                onAddAnnouncement={handleAddAnnouncement}
                onReallocateRoom={handleReallocateRoom}
              />
            </div>
          </div>
        )}

        {/* PRESENTATION: FULL PHONE VIEW */}
        {presentationLayout === 'phone-only' && (
          <div className="flex-1 bg-slate-950 flex items-center justify-center p-4 overflow-y-auto">
            <PhoneSimulatorFrame studentName={activeStudent.name}>
              <StudentSimulation 
                student={activeStudent}
                complaints={complaints}
                gatePasses={gatePasses}
                announcements={announcements}
                messMenu={WEEKLY_MESS_MENU}
                feeStructure={feeStructure}
                onAddComplaint={handleAddComplaint}
                onAddGatePass={handleAddGatePass}
                onAddFeedback={handleAddFeedback}
                onPayFees={handlePayFees}
              />
            </PhoneSimulatorFrame>
          </div>
        )}

        {/* PRESENTATION: FULL WARDEN SCREEN */}
        {presentationLayout === 'warden-only' && (
          <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
            <WardenDashboard 
              students={students}
              rooms={rooms}
              complaints={complaints}
              gatePasses={gatePasses}
              announcements={announcements}
              feedback={feedback}
              feeStructures={feeStructure}
              onApproveGatePass={handleApproveGatePass}
              onRejectGatePass={handleRejectGatePass}
              onUpdateComplaintStatus={handleUpdateComplaintStatus}
              onAddAnnouncement={handleAddAnnouncement}
              onReallocateRoom={handleReallocateRoom}
            />
          </div>
        )}

      </div>

    </div>
  );
}
