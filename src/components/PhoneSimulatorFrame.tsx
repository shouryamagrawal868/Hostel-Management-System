/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Signal, Shield, AppWindow } from 'lucide-react';

interface PhoneSimulatorFrameProps {
  children: React.ReactNode;
  studentName: string;
}

export default function PhoneSimulatorFrame({ children, studentName }: PhoneSimulatorFrameProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // first hour is 12
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 30000); // Update every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* Device Wrapper */}
      <div className="relative mx-auto w-[385px] h-[812px] bg-slate-900 rounded-[55px] p-3.5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border-4 border-slate-800 ring-2 ring-slate-700/50 backdrop-blur-md">
        
        {/* Speaker & Sensor Notch */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-7 w-40 bg-slate-900 rounded-b-3xl z-50 flex items-center justify-center gap-1.5 px-3">
          <div className="w-12 h-1 bg-slate-800 rounded-full"></div>
          <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
        </div>

        {/* Home & Volume side button aesthetics */}
        <div className="absolute -left-1.5 top-28 w-1 h-14 bg-slate-700 rounded-r-md"></div>
        <div className="absolute -left-1.5 top-48 w-1 h-10 bg-slate-700 rounded-r-md"></div>
        <div className="absolute -left-1.5 top-60 w-1 h-10 bg-slate-700 rounded-r-md"></div>
        <div className="absolute -right-1.5 top-40 w-1 h-16 bg-slate-700 rounded-l-md"></div>

        {/* Screen Area */}
        <div className="relative w-full h-full bg-slate-50 rounded-[40px] overflow-hidden flex flex-col select-none border border-slate-950/20 shadow-inner">
          
          {/* Status Bar */}
          <div className="h-11 pt-3 px-6 pb-2 flex justify-between items-center text-xs font-semibold text-slate-800 z-40 bg-slate-50">
            <span className="font-sans leading-none tracking-tight">{time}</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5 text-slate-800" strokeWidth={2.5} />
              <div className="flex items-center gap-0.5 text-[10px] font-mono tracking-tighter text-emerald-600 font-bold bg-emerald-50 px-1 rounded border border-emerald-200">
                <span>5G</span>
              </div>
              <Wifi className="w-3.5 h-3.5 text-slate-800" strokeWidth={2.5} />
              <div className="flex items-center gap-0.5">
                <span className="text-[10px] font-sans">94%</span>
                <Battery className="w-4 h-4 text-slate-800 rotate-0" strokeWidth={2} />
              </div>
            </div>
          </div>

          {/* Render Actual App Screen */}
          <div className="flex-1 overflow-hidden relative flex flex-col bg-slate-50">
            {children}
          </div>

          {/* Home Swipe Indicator */}
          <div className="h-6 w-full flex items-center justify-center bg-transparent shrink-0">
            <div className="w-32 h-1 bg-slate-800 rounded-full opacity-60"></div>
          </div>

        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500 font-mono">
        <Shield className="w-3.5 h-3.5 text-slate-400" />
        <span>Android Host App Simulator:</span>
        <span className="font-semibold text-slate-700">{studentName} (Active)</span>
      </div>
    </div>
  );
}
