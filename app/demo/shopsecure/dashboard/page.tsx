"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Package, User, LogOut, ShieldCheck, CreditCard } from "lucide-react";
import Link from "next/link";

export default function ShopSecureDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex flex-col">
           <div className="flex items-center gap-2">
              <ShoppingBag className="w-6 h-6 text-violet-600" />
              <h1 className="text-lg font-bold text-slate-900">ShopSecure</h1>
           </div>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
             <ShieldCheck className="w-4 h-4" />
             <span className="text-[11px] font-bold uppercase tracking-wider">AegisX Protected Session</span>
           </div>
           <Link href="/demo/shopsecure" className="text-slate-400 hover:text-slate-600">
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
               <h2 className="text-3xl font-extrabold text-slate-900">Welcome back, User!</h2>
               <p className="text-slate-500 font-medium">Logged in successfully. You have 2 active orders.</p>
            </div>
         </motion.div>

         <div className="grid md:grid-cols-3 gap-6 pt-4">
            {/* Orders Mock */}
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="md:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
               <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <Package className="w-5 h-5 text-violet-500" />
                  <h3 className="font-bold text-slate-800">Recent Orders</h3>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors">
                     <div>
                        <p className="font-bold text-sm text-slate-900">Order #88392-XT</p>
                        <p className="text-xs text-slate-500">Premium Wireless Headphones</p>
                     </div>
                     <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Shipped</span>
                  </div>
                  <div className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors">
                     <div>
                        <p className="font-bold text-sm text-slate-900">Order #88341-AB</p>
                        <p className="text-xs text-slate-500">Ergonomic Office Chair</p>
                     </div>
                     <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">Processing</span>
                  </div>
               </div>
            </motion.div>

            {/* Profile Mock */}
            <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6"
            >
               <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <User className="w-5 h-5 text-blue-500" />
                  <h3 className="font-bold text-slate-800">Your Profile</h3>
               </div>
               
               <div className="flex flex-col items-center text-center space-y-2">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center border border-slate-200">
                     <User className="w-8 h-8 text-slate-400" />
                  </div>
                  <div>
                     <p className="font-bold text-sm">user@shop.com</p>
                     <p className="text-xs text-slate-500">Premium Member</p>
                  </div>
               </div>

               <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                     <CreditCard className="w-4 h-4 text-slate-400" />
                     <div className="text-xs font-medium">
                        <p className="text-slate-900">VISA ending in 4242</p>
                        <p className="text-slate-500">Expires 12/28</p>
                     </div>
                  </div>
               </div>
            </motion.div>
         </div>
      </div>
    </div>
  );
}
