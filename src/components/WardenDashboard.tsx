/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Home, 
  Check, 
  X, 
  AlertCircle, 
  Megaphone, 
  Award, 
  Database,
  Search,
  CheckCircle2,
  Clock,
  Wrench,
  Sparkles,
  Inbox,
  Filter,
  DollarSign,
  UserPlus
} from 'lucide-react';
import { StudentProfile, Room, Complaint, GatePass, Announcement, FeeStructure, MessFeedback, ComplaintStatus } from '../types';

interface WardenDashboardProps {
  students: StudentProfile[];
  rooms: Room[];
  complaints: Complaint[];
  gatePasses: GatePass[];
  announcements: Announcement[];
  feedback: MessFeedback[];
  feeStructures: FeeStructure; // Amit's fee for simplicity
  onApproveGatePass: (id: string) => void;
  onRejectGatePass: (id: string) => void;
  onUpdateComplaintStatus: (id: string, status: ComplaintStatus, resolutionNotes?: string) => void;
  onAddAnnouncement: (title: string, content: string, important: boolean, author: string) => void;
  onReallocateRoom: (studentId: string, targetRoomNo: string) => void;
}

export default function WardenDashboard({
  students,
  rooms,
  complaints,
  gatePasses,
  announcements,
  feedback,
  feeStructures,
  onApproveGatePass,
  onRejectGatePass,
  onUpdateComplaintStatus,
  onAddAnnouncement,
  onReallocateRoom
}: WardenDashboardProps) {
  
  // Tab control
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'gatepasses' | 'complaints' | 'announcements' | 'feedback'>('overview');

  // Search & Filter States
  const [roomFilterFloor, setRoomFilterFloor] = useState<number | 'All'>('All');
  const [complaintFilterStatus, setComplaintFilterStatus] = useState<ComplaintStatus | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [newNoticeTitle, setNewNoticeTitle] = useState('');
  const [newNoticeContent, setNewNoticeContent] = useState('');
  const [newNoticeImportant, setNewNoticeImportant] = useState(false);
  const [newNoticeAuthor, setNewNoticeAuthor] = useState('Chief Warden Dr. Gupta');
  const [noticeSuccess, setNoticeSuccess] = useState(false);

  // Resolution Notes Modal State
  const [resolvingComplaintId, setResolvingComplaintId] = useState<string | null>(null);
  const [resNotes, setResNotes] = useState('');

  // Room Allocation selection state
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(rooms[0]);
  const [allocatingStudentId, setAllocatingStudentId] = useState('');
  const [allocSuccessMessage, setAllocSuccessMessage] = useState('');

  // 1. Calculate Statistics
  const totalSlots = rooms.reduce((acc, r) => acc + (r.capacity), 0);
  const occupiedSlots = rooms.reduce((acc, r) => acc + r.occupied, 0);
  const occupancyRate = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  const totalStudentsCount = students.length;
  const activeComplaintsCount = complaints.filter(c => c.status !== 'Resolved').length;
  const pendingGatePassesCount = gatePasses.filter(g => g.status === 'Pending').length;

  // Average Mess rating calculation
  const averageMessRating = feedback.length > 0 
    ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
    : '4.2';

  // Handlers
  const handlePublishAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoticeTitle || !newNoticeContent) return;
    onAddAnnouncement(newNoticeTitle, newNoticeContent, newNoticeImportant, newNoticeAuthor);
    setNewNoticeTitle('');
    setNewNoticeContent('');
    setNewNoticeImportant(false);
    setNoticeSuccess(true);
    setTimeout(() => setNoticeSuccess(false), 3000);
  };

  const handleResolveComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resolvingComplaintId || !resNotes) return;
    onUpdateComplaintStatus(resolvingComplaintId, 'Resolved', resNotes);
    setResolvingComplaintId(null);
    setResNotes('');
  };

  const handleRoomAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoom || !allocatingStudentId) return;
    onReallocateRoom(allocatingStudentId, selectedRoom.roomNo);
    setAllocatingStudentId('');
    setAllocSuccessMessage(`Student allocated successfully to Room ${selectedRoom.roomNo}`);
    setTimeout(() => setAllocSuccessMessage(''), 4000);
  };

  // Filter components lists
  const filteredRooms = rooms.filter(r => roomFilterFloor === 'All' ? true : r.floor === roomFilterFloor);
  const filteredComplaints = complaints.filter(c => {
    const matchesStatus = complaintFilterStatus === 'All' ? true : c.status === complaintFilterStatus;
    const matchesSearch = c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.roomNo.includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full bg-slate-50 font-sans text-slate-800">
      
      {/* Top Banner Control Board / Branding */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-indigo-600">
              Hostel Admin Central Control Portal
            </span>
          </div>
          <h1 className="text-lg font-bold font-display text-slate-800 mt-0.5 flex items-center gap-1.5">
            <Database className="w-4.5 h-4.5 text-indigo-500" />
            Warden Administration Desk
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-slate-50 p-1.5 px-3 rounded-lg border border-slate-200">
          <div className="text-right">
            <span className="block text-[9px] uppercase font-bold text-slate-500 font-sans tracking-wider">Security Gatekeeper Sync</span>
            <span className="text-xs font-mono font-semibold text-slate-700">ACTIVE: Node WS-3000 online</span>
          </div>
        </div>
      </header>

      {/* Main Container: sidebar (for warden) and workspace */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDE BAR NAVIGATION */}
        <aside className="w-64 bg-slate-900 border-r border-slate-950 text-slate-300 flex flex-col p-4 space-y-1.5 justify-start shrink-0">
          <div className="p-2 border-b border-slate-850 mb-3 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
              <span className="font-bold text-white tracking-tight font-display text-sm">DormMaster Pro</span>
            </div>
          </div>

          <p className="text-[10px] font-bold uppercase text-slate-500 px-3 tracking-wider mb-2 font-display">Workspace</p>
          
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center gap-3 cursor-pointer border-none ${
              activeTab === 'overview' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Users className="w-4 h-4 text-indigo-400" />
            <span>Dashboard Overview</span>
          </button>

          <button 
            onClick={() => { setActiveTab('rooms'); }}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center gap-3 cursor-pointer border-none ${
              activeTab === 'rooms' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Home className="w-4 h-4 text-slate-400" />
            <span>Rooms & Allocations</span>
          </button>

          <button 
            onClick={() => setActiveTab('gatepasses')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center justify-between cursor-pointer border-none ${
              activeTab === 'gatepasses' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Outing Permissions</span>
            </div>
            {pendingGatePassesCount > 0 && (
              <span className="bg-amber-500 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded ml-auto">
                {pendingGatePassesCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('complaints')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center justify-between cursor-pointer border-none ${
              activeTab === 'complaints' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <div className="flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-rose-400 animate-pulse" />
              <span>Complaints & Tickets</span>
            </div>
            {activeComplaintsCount > 0 && (
              <span className="bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded ml-auto">
                {activeComplaintsCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('announcements')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center gap-3 cursor-pointer border-none ${
              activeTab === 'announcements' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Megaphone className="w-4 h-4 text-amber-400" />
            <span>Publish Announcements</span>
          </button>

          <button 
            onClick={() => setActiveTab('feedback')}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold font-sans transition flex items-center gap-3 cursor-pointer border-none ${
              activeTab === 'feedback' 
                ? 'bg-slate-800 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-850'
            }`}
          >
            <Award className="w-4 h-4 text-purple-400" />
            <span>Mess Committee Logs</span>
          </button>

          <div className="h-px bg-slate-800 my-4" />

          {/* Quick System Information details */}
          <div className="bg-slate-950 text-slate-300 p-3.5 rounded-xl text-[10px] leading-relaxed border border-slate-800 mt-auto">
            <p className="font-bold text-white mb-1.5 uppercase tracking-wider flex items-center gap-1 text-[11px] font-display">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> System Report
            </p>
            <div className="grid grid-cols-2 gap-1.5 font-mono text-slate-400">
              <span>Rooms Use:</span>
              <span className="font-bold text-white text-right">{occupancyRate}%</span>
              <span>Grievances:</span>
              <span className="font-bold text-emerald-400 text-right">Healthy</span>
              <span>Gatekeeper:</span>
              <span className="font-bold text-emerald-400 text-right">Online</span>
            </div>
          </div>
        </aside>

        {/* WORKSPACE AREA */}
        <main className="flex-1 p-6 overflow-y-auto bg-slate-50 text-slate-800 space-y-6">

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900">Hostel Overview Dashboard</h2>
                  <p className="text-xs text-slate-500">Live operational intelligence telemetry stats</p>
                </div>
                <div className="text-xs font-mono font-bold bg-white text-slate-700 px-3 py-1.5 rounded-xl border border-slate-200 flex items-center gap-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping"></span>
                  <span>System Live Feed</span>
                </div>
              </div>

              {/* Stat Cards Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2 block font-display">Residents Logged</span>
                    <p className="text-3xl font-bold text-slate-900">{totalStudentsCount}</p>
                    <span className="text-[10px] font-bold text-emerald-600 mt-1 block font-mono">100% VERIFIED</span>
                  </div>
                  <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2 block font-display">Bed Occupancy Rate</span>
                    <p className="text-3xl font-bold text-slate-900">{occupancyRate}%</p>
                    <span className="text-[10px] font-bold text-indigo-600 mt-1 block font-mono">
                      {occupiedSlots} / {totalSlots} SLOTS
                    </span>
                  </div>
                  <div className="w-11 h-11 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                    <Home className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2 block font-display">Active Complaints</span>
                    <p className="text-3xl font-bold text-slate-900">{activeComplaintsCount}</p>
                    <span className="text-[10px] font-bold text-rose-500 mt-1 block font-mono">PENDING ATTENTION</span>
                  </div>
                  <div className="w-11 h-11 bg-rose-50 text-rose-600 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 animate-pulse" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2 block font-display">Mess Satisfaction</span>
                    <p className="text-3xl font-bold text-slate-900">{averageMessRating}★</p>
                    <span className="text-[10px] font-bold text-amber-500 mt-1 block font-mono">
                      RESIDENT RATED
                    </span>
                  </div>
                  <div className="w-11 h-11 bg-amber-50 text-amber-500 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* visual representation panel */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Visual Bed Allocation Graph chart using pure CSS & SVG */}
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold font-display text-slate-800 uppercase tracking-wider mb-4">Floor Occupancy Distribution</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                        <span>Floor 1 (Ground & Lady Residents Block)</span>
                        <span>{Math.round((rooms.filter(r => r.floor === 1 && r.status === 'Full').length / rooms.filter(r => r.floor === 1).length) * 100) || 50}% Occupied</span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: '66%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                        <span>Floor 2 (Aryabhata Engineering block)</span>
                        <span>{Math.round((rooms.filter(r => r.floor === 2 && r.status === 'Full').length / rooms.filter(r => r.floor === 2).length) * 100) || 40}% Occupied</span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: '75%' }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center text-xs text-slate-600 font-semibold mb-1">
                        <span>Floor 3 (Research Lab and Special Scholars block)</span>
                        <span>{Math.round((rooms.filter(r => r.floor === 3 && r.status === 'Full').length / rooms.filter(r => r.floor === 3).length) * 100) || 10}% Occupied</span>
                      </div>
                      <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full transition-all" style={{ width: '33%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-indigo-50/50 border border-indigo-100 rounded-lg flex items-start gap-3">
                    <Inbox className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold font-display text-indigo-900 uppercase">Emergency Notification Queue</h4>
                      <p className="text-xs text-slate-650 leading-relaxed mt-0.5">
                        Students lodging reports and requesting outings are immediately propagated here. Click side menu to manage details.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick actions for presentations */}
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5">
                    <Users className="w-40 h-40" />
                  </div>
                  <h3 className="text-sm font-bold font-display text-slate-800 uppercase tracking-wider mb-4">Quick Demonstration Actions</h3>
                  <p className="text-xs text-slate-500 leading-normal mb-4">
                    For final year evaluation presentation, you can demonstrate instant sync side-by-side with the Android phone. Toggle student profiles inside the phone simulator to test.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <button 
                      onClick={() => setActiveTab('gatepasses')}
                      className="p-3 text-left bg-slate-50 hover:bg-slate-100 border border-slate-250 transition rounded-lg"
                    >
                      <h4 className="text-xs font-bold font-display text-slate-800 uppercase">1. Outing Passes</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Approve pending outings & watch QR generate instantly on student's phone.</p>
                    </button>

                    <button 
                      onClick={() => setActiveTab('complaints')}
                      className="p-3 text-left bg-slate-50 hover:bg-slate-100 border border-slate-250 transition rounded-lg"
                    >
                      <h4 className="text-xs font-bold font-display text-slate-800 uppercase">2. Resolve Bugs</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Simulate electrician / plumber repair actions updating real-time.</p>
                    </button>

                    <button 
                      onClick={() => setActiveTab('announcements')}
                      className="p-3 text-left bg-slate-50 hover:bg-slate-100 border border-slate-250 transition rounded-lg"
                    >
                      <h4 className="text-xs font-bold font-display text-slate-800 uppercase">3. Publish Alert</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Broadcast new regulatory alerts onto the notice board carousel feeds.</p>
                    </button>

                    <button 
                      onClick={() => setActiveTab('rooms')}
                      className="p-3 text-left bg-slate-50 hover:bg-slate-100 border border-slate-250 transition rounded-lg"
                    >
                      <h4 className="text-xs font-bold font-display text-slate-800 uppercase">4. Allocate Beds</h4>
                      <p className="text-[10px] text-slate-500 mt-1">Relocate student Amit or Sneha to vacant double/four share room options.</p>
                    </button>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: ROOMS & ALLOCATIONS */}
          {activeTab === 'rooms' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900">Room Allocation Map</h2>
                  <p className="text-xs text-slate-500">Visual mapping and reservation database portal</p>
                </div>
                
                {/* Floor Filter */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 text-xs shadow-sm">
                  <span className="font-bold text-slate-500 px-2 py-1"><Filter className="w-3.5 h-3.5 inline mr-1" /> Floor:</span>
                  <button 
                    onClick={() => setRoomFilterFloor('All')}
                    className={`px-3 py-1 rounded-lg font-bold transition ${roomFilterFloor === 'All' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    All
                  </button>
                  <button 
                    onClick={() => setRoomFilterFloor(1)}
                    className={`px-3 py-1 rounded-lg font-bold transition ${roomFilterFloor === 1 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Fl 1
                  </button>
                  <button 
                    onClick={() => setRoomFilterFloor(2)}
                    className={`px-3 py-1 rounded-lg font-bold transition ${roomFilterFloor === 2 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Fl 2
                  </button>
                  <button 
                    onClick={() => setRoomFilterFloor(3)}
                    className={`px-3 py-1 rounded-lg font-bold transition ${roomFilterFloor === 3 ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
                  >
                    Fl 3
                  </button>
                </div>
              </div>

              {/* Rooms Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {filteredRooms.map((room) => {
                      const isFull = room.status === 'Full';
                      const isMaintenance = room.status === 'Maintenance';
                      const isVacant = room.occupied === 0 && !isMaintenance;
                      const selected = selectedRoom?.roomNo === room.roomNo;
                      
                      return (
                        <div 
                          key={room.roomNo}
                          onClick={() => setSelectedRoom(room)}
                          className={`p-4 rounded-xl border transition cursor-pointer select-none text-left relative ${
                            selected 
                              ? 'bg-indigo-50 border-indigo-500 ring-2 ring-indigo-500/20 shadow-md' 
                              : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-bold font-display text-base text-slate-800">{room.roomNo}</span>
                            <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                              isFull ? 'bg-rose-100 text-rose-700' :
                              isMaintenance ? 'bg-amber-100 text-amber-700' :
                              isVacant ? 'bg-blue-100 text-blue-700' :
                              'bg-emerald-100 text-emerald-700'
                            }`}>
                              {room.status}
                            </span>
                          </div>

                          <span className="text-[10px] text-slate-400 block mt-1 font-semibold">{room.type}</span>
                          
                          {/* Visual occupancy circles */}
                          <div className="flex items-center gap-1.5 mt-4">
                            {Array.from({ length: room.capacity }).map((_, index) => {
                              const occupied = index < room.occupied;
                              return (
                                <div 
                                  key={index}
                                  className={`w-3.5 h-3.5 rounded-full border ${
                                    isMaintenance ? 'bg-amber-400 border-amber-500' :
                                    occupied ? 'bg-indigo-600 border-indigo-700' : 'bg-slate-100 border-slate-300'
                                  }`}
                                  title={occupied ? "Bed Occupied" : "Vacant bed Space"}
                                ></div>
                              );
                            })}
                            <span className="text-[10px] text-slate-500 font-bold ml-auto font-mono">
                              {room.occupied}/{room.capacity}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Room Allocation and Detail panel sidebar */}
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4">
                  {selectedRoom ? (
                    <>
                      <div className="border-b border-slate-100 pb-3">
                        <span className="text-[9px] font-extrabold text-indigo-600 uppercase tracking-wider block">Currently selected</span>
                        <h3 className="text-xl font-extrabold text-slate-800 mt-0.5">Room {selectedRoom.roomNo}</h3>
                        <p className="text-xs text-slate-400 font-semibold">{selectedRoom.type} • Floor {selectedRoom.floor}</p>
                      </div>

                      {/* Occupant details */}
                      <div>
                        <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">Current Occupants</h4>
                        {selectedRoom.occupiedBy.length === 0 ? (
                          <p className="text-xs text-slate-400 py-3 text-center bg-slate-50 rounded-xl font-medium">No occupant assigned to this room</p>
                        ) : (
                          <div className="space-y-1.5">
                            {selectedRoom.occupiedBy.map((regNo) => {
                              const matchStudent = students.find(s => s.registerNo === regNo);
                              return (
                                <div key={regNo} className="bg-slate-50 p-2 rounded-xl flex items-center gap-3 border border-slate-100/50">
                                  {matchStudent ? (
                                    <>
                                      <img src={matchStudent.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                                      <div>
                                        <p className="text-xs font-bold text-slate-800">{matchStudent.name}</p>
                                        <span className="text-[9px] text-slate-400 font-mono block">{matchStudent.registerNo}</span>
                                      </div>
                                    </>
                                  ) : (
                                    <div>
                                      <span className="text-xs font-bold text-slate-800">{regNo}</span>
                                      <span className="text-[9px] text-slate-400 font-mono block">External Cohort student</span>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Reallocate Room Form */}
                      {selectedRoom.status !== 'Full' && selectedRoom.status !== 'Maintenance' ? (
                        <form onSubmit={handleRoomAllocation} className="pt-3 border-t border-slate-100 space-y-3">
                          <h4 className="text-xs font-extrabold text-indigo-700 uppercase tracking-widest flex items-center gap-1">
                            <UserPlus className="w-4 h-4" /> Allocate Bed Space
                          </h4>
                          
                          {allocSuccessMessage && (
                            <p className="text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-100 py-2 px-2.5 rounded-lg">
                              {allocSuccessMessage}
                            </p>
                          )}

                          <div>
                            <label className="text-[9px] uppercase font-extrabold text-slate-400 block mb-1">Select Student to place</label>
                            <select
                              value={allocatingStudentId}
                              onChange={(e) => setAllocatingStudentId(e.target.value)}
                              className="w-full text-xs font-semibold bg-slate-50 border border-slate-100 rounded-lg p-2 focus:outline-none"
                            >
                              <option value="">-- Choose student --</option>
                              {/* Show students who are NOT in this room */}
                              {students
                                .filter(s => s.roomNo !== selectedRoom.roomNo)
                                .map(student => (
                                  <option key={student.id} value={student.id}>
                                    {student.name} ({student.roomNo ? `Room: ${student.roomNo}` : 'Unallocated'})
                                  </option>
                                ))
                              }
                            </select>
                          </div>

                          <button 
                            type="submit"
                            disabled={!allocatingStudentId}
                            className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-100 disabled:text-slate-400 text-white font-bold text-xs py-2 rounded-xl transition cursor-pointer"
                          >
                            Assign to Room {selectedRoom.roomNo}
                          </button>
                        </form>
                      ) : (
                        <div className="bg-rose-50 border border-rose-100 p-3 rounded-xl">
                          <p className="text-[11px] font-bold text-rose-800">Beds Exhausted or Under Maintenance</p>
                          <p className="text-[10px] text-rose-600 mt-0.5">Allocation is barred until bed spaces are liberated or maintenance ends.</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-12 text-slate-400">
                      <Home className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                      <p className="text-xs font-semibold">Select any room card to initiate bed assignments and logs.</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: GATE PASS APPROVALS */}
          {activeTab === 'gatepasses' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900">Student Gate Pass Permission Panel</h2>
                <p className="text-xs text-slate-500">Review, verify guardian consent status, and authorize boarding outages</p>
              </div>

              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 font-semibold uppercase text-[10px] tracking-wider border-b border-slate-200">
                        <th className="py-3 px-4">Student</th>
                        <th className="py-3 px-4">Room</th>
                        <th className="py-3 px-4">Pass Type</th>
                        <th className="py-3 px-4">Out / In Timings</th>
                        <th className="py-3 px-4">Detailed Justification</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {gatePasses.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="text-center py-10 text-slate-400">No gate passes recorded.</td>
                        </tr>
                      ) : (
                        gatePasses.map((pass) => (
                          <tr key={pass.id} className="hover:bg-slate-50/50 transition">
                            <td className="py-3.5 px-4">
                              <span className="font-extrabold text-slate-800 block">{pass.studentName}</span>
                              <span className="text-[9px] text-slate-400 block font-mono">ID: {pass.studentId} | {pass.phone}</span>
                            </td>
                            <td className="py-3.5 px-4 font-bold text-slate-600">{pass.roomNo}</td>
                            <td className="py-3.5 px-4">
                              <span className="px-2 py-0.5 rounded font-bold text-[10.5px] bg-indigo-50 text-indigo-700">
                                {pass.type}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-slate-600 font-medium">
                              <span className="block text-[10.5px]">Out: {pass.dateOut}</span>
                              <span className="block text-[10px] text-slate-400">In: {pass.dateIn}</span>
                            </td>
                            <td className="py-3.5 px-4 text-slate-600 font-semibold max-w-xs truncate" title={pass.reason}>
                              {pass.reason}
                            </td>
                            <td className="py-3.5 px-4">
                              {pass.status === 'Approved' && (
                                <span className="inline-flex items-center gap-0.5 text-[9px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                                  <CheckCircle2 className="w-3 h-3" /> Approved
                                </span>
                              )}
                              {pass.status === 'Rejected' && (
                                <span className="inline-flex items-center gap-0.5 text-[9px] font-extrabold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                                  <Clock className="w-3 h-3" /> Rejected
                                </span>
                              )}
                              {pass.status === 'Pending' && (
                                <span className="inline-flex items-center gap-0.5 text-[9px] font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100 animate-pulse">
                                  <Clock className="w-3 h-3" /> Pending Review
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              {pass.status === 'Pending' ? (
                                <div className="flex gap-1.5 justify-end">
                                  <button
                                    onClick={() => onApproveGatePass(pass.id)}
                                    className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 hover:text-emerald-700 border border-emerald-100 rounded-lg transition cursor-pointer"
                                    title="Approve Outing Gatepass"
                                  >
                                    <Check className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => onRejectGatePass(pass.id)}
                                    className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 hover:text-rose-700 border border-rose-100 rounded-lg transition cursor-pointer"
                                    title="Reject Request"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 font-mono italic">Finalized</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COMPLAINTS & TICKETS */}
          {activeTab === 'complaints' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display text-slate-900">Maintenance Tickets & Grievance Registry</h2>
                  <p className="text-xs text-slate-500">Monitor rooms breakdown issues, assign plumbers/electricians, verify fixes</p>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="Search complaints room/person..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="text-xs bg-white text-slate-700 font-semibold border border-slate-200 rounded-lg py-2 pl-9 pr-4 focus:ring-1 focus:ring-indigo-500 focus:outline-none shadow-sm"
                    />
                  </div>

                  <select
                    value={complaintFilterStatus}
                    onChange={(e) => setComplaintFilterStatus(e.target.value as any)}
                    className="text-xs bg-white text-slate-700 font-bold border border-slate-200 rounded-lg py-2 px-3 focus:outline-none shadow-sm"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Pending">Pending Queue</option>
                    <option value="In Progress">In Progress (Engineer active)</option>
                    <option value="Resolved">Resolved Issues</option>
                  </select>
                </div>
              </div>

              {/* Complaints Table / List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredComplaints.length === 0 ? (
                  <div className="bg-white rounded-xl p-8 border border-slate-200 shadow-sm text-center col-span-2 text-slate-400">
                    <Wrench className="w-12 h-12 mx-auto text-slate-300 mb-2" />
                    <p className="text-xs font-semibold">No complaints filter match found.</p>
                  </div>
                ) : (
                  filteredComplaints.map((comp) => {
                    const isHigh = comp.priority === 'High';
                    return (
                      <div key={comp.id} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <div className="flex gap-1.5 flex-wrap">
                              <span className="text-[9px] font-mono font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded">
                                {comp.id}
                              </span>
                              <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-100">
                                {comp.category}
                              </span>
                              <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                                isHigh ? 'bg-rose-100 text-rose-700' :
                                comp.priority === 'Medium' ? 'bg-amber-100 text-amber-700' :
                                'bg-blue-100 text-blue-700'
                              }`}>
                                {comp.priority} Priority
                              </span>
                            </div>

                            <div>
                              {comp.status === 'Resolved' && (
                                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-0.5">
                                  <CheckSquareIcon className="w-3.5 h-3.5" /> Resolved
                                </span>
                              )}
                              {comp.status === 'In Progress' && (
                                <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 flex items-center gap-0.5 animate-pulse">
                                  <Clock className="w-3.5 h-3.5" /> Technical Team On-Site
                                </span>
                              )}
                              {comp.status === 'Pending' && (
                                <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100 flex items-center gap-0.5">
                                  <Clock className="w-3.5 h-3.5" /> Queued Ticket
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="mt-3">
                            <span className="text-[10px] text-slate-400 font-bold block">ROOM: {comp.roomNo} • {comp.studentName}</span>
                            <h4 className="text-sm font-bold text-slate-800 mt-1">{comp.title}</h4>
                            <p className="text-xs text-slate-500 mt-1 leading-normal">{comp.description}</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-mono">Date: {comp.dateSubmitted}</span>
                          
                          <div className="flex gap-1.5">
                            {comp.status === 'Pending' && (
                              <button
                                onClick={() => onUpdateComplaintStatus(comp.id, 'In Progress')}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-xl transition cursor-pointer"
                              >
                                Dispatch Technician
                              </button>
                            )}

                            {comp.status === 'In Progress' && (
                              <button
                                onClick={() => { setResolvingComplaintId(comp.id); }}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-xl transition cursor-pointer"
                              >
                                Complete Repair Ticket
                              </button>
                            )}

                            {comp.status === 'Resolved' && comp.resolutionNotes && (
                              <p className="text-[10.5px] italic text-slate-400 font-medium">Notes: {comp.resolutionNotes}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 5: PUBLISH ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900">Broadcast Notice Board Announcements</h2>
                <p className="text-xs text-slate-500">Draft notifications and push critical safety policy advisories directly to students phone screens</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Form to post */}
                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm lg:col-span-2 space-y-4">
                  <h3 className="text-sm font-bold font-display text-slate-700 uppercase tracking-wider border-b border-slate-100 pb-2">Draft Notice Bulletin</h3>
                  
                  {noticeSuccess && (
                    <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 py-2 px-3 rounded-lg animate-fade-in">
                      Bulletin published instantly to dynamic resident notice-boards.
                    </p>
                  )}

                  <form onSubmit={handlePublishAnnouncement} className="space-y-4">
                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Notice Headline Title</label>
                      <input 
                        type="text" 
                        required
                        value={newNoticeTitle} 
                        onChange={(e) => setNewNoticeTitle(e.target.value)} 
                        placeholder="e.g. Water shortage notice / Biometrics checks curfew rules"
                        className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Author Identity Label</label>
                      <input 
                        type="text" 
                        required
                        value={newNoticeAuthor} 
                        onChange={(e) => setNewNoticeAuthor(e.target.value)} 
                        placeholder="e.g. Office of General Warden / Dr Gupta"
                        className="w-full text-xs font-semibold bg-white border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Bulletin Contents</label>
                      <textarea 
                        required
                        value={newNoticeContent} 
                        onChange={(e) => setNewNoticeContent(e.target.value)} 
                        placeholder="Type standard notification paragraphs specifying dates, details, restriction policies, instruction targets..."
                        className="w-full h-32 text-xs bg-white border border-slate-200 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400 resize-none shadow-sm"
                      />
                    </div>

                    <label className="flex items-center gap-2 bg-rose-50/20 p-2.5 border border-rose-100 rounded-lg cursor-pointer">
                      <input 
                        type="checkbox"
                        checked={newNoticeImportant}
                        onChange={(e) => setNewNoticeImportant(e.target.checked)}
                        className="w-4 h-4 rounded text-indigo-600 focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                      />
                      <span className="text-[10px] text-rose-800 font-bold uppercase tracking-wider">
                        Mark as Urgent Important Notice
                      </span>
                    </label>

                    <button 
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-lg transition cursor-pointer flex items-center justify-center gap-1 shadow"
                    >
                      <Megaphone className="w-4 h-4" />
                      <span>Post Regulation Bulletin</span>
                    </button>
                  </form>
                </div>

                {/* Live board feed preview */}
                <div className="lg:col-span-3 bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold font-display text-slate-700 uppercase tracking-wider border-b border-slate-100 pb-2 mb-4">Board History Feed</h3>
                  <div className="space-y-3 max-h-[420px] overflow-y-auto">
                    {announcements.map((ann) => (
                      <div 
                        key={ann.id} 
                        className={`p-4 rounded-xl border ${ann.important ? 'border-rose-200 bg-rose-50/10' : 'border-slate-200 bg-slate-50/50'}`}
                      >
                        <div className="flex justify-between items-start flex-wrap gap-2">
                          <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded ${
                            ann.important ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {ann.important ? 'Urgent Adjudication' : 'General'}
                          </span>
                          <span className="text-[9px] font-mono text-slate-400">{ann.date}</span>
                        </div>
                        <h4 className="text-xs font-black text-slate-800 mt-2">{ann.title}</h4>
                        <p className="text-xs text-slate-600 mt-1 leading-normal">{ann.content}</p>
                        <span className="block text-[9.5px] text-slate-400 font-bold mt-2.5">Origin: {ann.author}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 6: MESS COMMITTEE FEEDBACK LOGS */}
          {activeTab === 'feedback' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h2 className="text-xl font-bold font-display text-slate-900">Food Quality & Mess Logs</h2>
                <p className="text-xs text-slate-500">Live student audits of hygiene, food taste, menu adherence</p>
              </div>

              {/* Feed logs */}
              <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4 font-sans">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-150 shadow-inner">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Total Audits Logged</span>
                    <span className="text-base font-bold text-slate-800">{feedback.length} submissions</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Meal Satisfaction Indicator</span>
                    <span className="text-base font-bold text-amber-500 font-mono">{averageMessRating} / 5.0★</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {feedback.map((feed) => (
                    <div key={feed.id} className="p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl">
                      <div className="flex justify-between items-center flex-wrap gap-2">
                        <div>
                          <span className="font-bold text-xs text-slate-800 font-display">{feed.studentName}</span>
                          <span className="text-[10px] text-slate-400 ml-2 font-medium">Session: {feed.type}</span>
                        </div>
                        <div className="flex text-amber-500 font-bold font-mono text-xs">
                          {Array.from({ length: feed.rating }).map((_, i) => '★')}
                          {Array.from({ length: 5 - feed.rating }).map((_, i) => '☆')}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 font-medium italic">"{feed.comment}"</p>
                      <div className="text-[9px] text-slate-405 font-mono text-right mt-1.5">{feed.date}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* COMPLAINT RESOLUTION NOTES MODAL */}
      {resolvingComplaintId && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 w-full max-w-md relative shadow-xl border border-slate-100 text-left">
            <h3 className="text-sm font-black text-rose-800 uppercase flex items-center gap-1.5 border-b border-slate-100 pb-2 mb-4">
              <Wrench className="w-4 h-4 text-rose-600" /> Lodge Final Repair Notes
            </h3>

            <form onSubmit={handleResolveComplaintSubmit} className="space-y-4">
              <p className="text-xs text-slate-500 leading-normal">
                Please describe the specific action taken by technical dispatch to permanent-resolve complaint key: <strong className="text-slate-700">{resolvingComplaintId}</strong>
              </p>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Resolution Description Notes</label>
                <textarea
                  required
                  value={resNotes}
                  onChange={(e) => setResNotes(e.target.value)}
                  placeholder="e.g. Electrician Sharma replaced the loose switchboard wall sockets on LHS corridor unit."
                  className="w-full h-24 text-slate-700 text-xs bg-slate-50 border border-slate-100 rounded-xl p-2.5 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setResolvingComplaintId(null)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs px-3 py-2 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
                >
                  Close Repair Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// Inline subcomponent to prevent missing icon definitions
function CheckSquareIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
