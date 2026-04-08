"use client";

import { motion } from "framer-motion";
import { User, LogOut, ShieldCheck, Activity, FileText, CalendarCheck, FileStack, Bell } from "lucide-react";
import Link from "next/link";

export default function MedicareDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex flex-col">
           <div className="flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              <h1 className="text-lg font-bold text-slate-900">MediCare Secure</h1>
           </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
             <ShieldCheck className="w-4 h-4" />
             <span className="text-[11px] font-bold uppercase tracking-wider">Protected by AegisX Autonomous SOC</span>
           </div>
           <Link href="/demo/medicare" className="text-slate-400 hover:text-slate-600">
              <LogOut className="w-5 h-5" />
           </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-[1000px] mx-auto p-6 lg:p-12 space-y-8">
         <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
         >
            <div>
               <h2 className="text-3xl font-extrabold text-slate-900">Welcome to Patient Dashboard</h2>
               <p className="text-slate-500 font-medium">Logged in successfully. Next appointment in 3 days.</p>
            </div>
         </motion.div>

         <div className="grid md:grid-cols-3 gap-6 pt-4">
            {/* Appointments Mock */}
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="md:col-span-2 space-y-6"
            >
               <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                     <CalendarCheck className="w-5 h-5 text-blue-500" />
                     <h3 className="font-bold text-slate-800">Your Appointments</h3>
                  </div>
                  <div className="space-y-4">
                     <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors border border-blue-100 bg-blue-50/30">
                        <div className="flex items-center gap-4">
                           <div className="bg-white p-2 rounded-lg border border-slate-200">
                              <p className="text-[10px] font-bold text-blue-600 uppercase text-center leading-tight">Oct</p>
                              <p className="text-lg font-black text-slate-700 text-center leading-tight">14</p>
                           </div>
                           <div>
                              <p className="font-bold text-sm text-slate-900">Dr. Sarah Jenkins - Cardiology</p>
                              <p className="text-xs text-slate-500">10:00 AM • Main Wing</p>
                           </div>
                        </div>
                        <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded">Confirmed</span>
                     </div>
                  </div>
               </div>

               {/* Reports Mock */}
               <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                     <FileStack className="w-5 h-5 text-blue-500" />
                     <h3 className="font-bold text-slate-800">Lab Results & Reports</h3>
                  </div>
                  <div className="space-y-3">
                     <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center gap-3">
                           <FileText className="w-8 h-8 text-slate-300" />
                           <div>
                              <p className="font-bold text-sm text-slate-900">Comprehensive Metabolic Panel</p>
                              <p className="text-xs text-slate-500">Completed: Oct 02, 2024</p>
                           </div>
                        </div>
                        <button className="text-xs font-bold text-blue-600 px-3 py-1.5 rounded-lg border border-blue-200 hover:bg-blue-50">View</button>
                     </div>
                  </div>
               </div>
            </motion.div>

            {/* Profile Mock */}
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6 self-start"
            >
               <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                     <User className="w-5 h-5 text-blue-500" />
                     <h3 className="font-bold text-slate-800">Patient Profile</h3>
                  </div>
               </div>
               
               <div className="flex flex-col items-center text-center space-y-2">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100">
                     <User className="w-8 h-8 text-blue-400" />
                  </div>
                  <div>
                     <p className="font-bold text-sm">patient@hospital.com</p>
                     <p className="text-xs text-slate-500">ID: MC-492-881A</p>
                  </div>
               </div>

               <div className="pt-4 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between p-2">
                     <span className="text-xs text-slate-500">Blood Type</span>
                     <span className="text-xs font-bold text-red-500">O+</span>
                  </div>
                  <div className="flex items-center justify-between p-2">
                     <span className="text-xs text-slate-500">Insurance</span>
                     <span className="text-xs font-bold text-slate-700">Aetna Premium</span>
                  </div>
               </div>
            </motion.div>
         </div>
      </div>
    </div>
  );
}
