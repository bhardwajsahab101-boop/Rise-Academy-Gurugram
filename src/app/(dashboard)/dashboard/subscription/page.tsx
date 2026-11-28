'use client'

import { useSchool } from '../../../../lib/SchoolContext'
import Link from 'next/link'
import ClientAuth from '../../ClientAuth'

export default function SubscriptionBillingPage() {
  const { schoolName } = useSchool()

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn select-none pb-12">
      <ClientAuth />
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black tracking-widest uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                Active Lifetime License
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">License & System Plan</h1>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {schoolName || 'Your school'} is configured with completely infinite access to all modules and tools.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2.5 rounded-xl transition"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Status Card */}
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block">Active Plan</span>
                <h2 className="text-2xl font-black tracking-tight text-white mt-1">Infinite Enterprise Tier</h2>
                <p className="text-xs text-indigo-200/70 mt-1">Zero subscription restrictions. All features and limits are permanent and infinite.</p>
              </div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-black uppercase px-4 py-2 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Permanent / No Expiry
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-indigo-800/50">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider block">Students</span>
                <span className="text-xl font-black text-white mt-1 block">Unlimited (∞)</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider block">Teachers & Staff</span>
                <span className="text-xl font-black text-white mt-1 block">Unlimited (∞)</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider block">Vault Storage</span>
                <span className="text-xl font-black text-white mt-1 block">Unlimited (∞)</span>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-wider block">AI & Messaging</span>
                <span className="text-xl font-black text-white mt-1 block">Unlimited (∞)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modules Enabled */}
        <div className="bg-white border border-slate-200/70 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">Included System Modules</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              'Student Admissions & Profiles',
              'Attendance & Smart Registers',
              'Academics (Homework, Exams, Report Cards)',
              'Fees, Billing & Receipt Generation',
              'Documents Vault Storage',
              'Parent & Family Portal',
              'Library Management System',
              'School Transport Management',
              'Communication Center (SMS, WhatsApp, Email)',
              'Staff & Payroll Registries',
              'Analytics & Custom Reporting',
              'AI Student Scanner & Copilot'
            ].map(module => (
              <div key={module} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <span className="w-5 h-5 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                <span className="text-xs font-bold text-slate-700">{module}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
  )
}
