/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, Activity, Target, ShieldAlert, HeartPulse, Sparkles, Phone } from 'lucide-react';
import { Condition } from '../types';

interface ConditionDrawerProps {
  condition: Condition | null;
  onClose: () => void;
  onBook: () => void;
}

export default function ConditionDrawer({ condition, onClose, onBook }: ConditionDrawerProps) {
  if (!condition) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      {/* Backdrop clickable zone */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Slide-over Content Panel */}
      <div 
        id={`condition-drawer-${condition.id}`}
        className="relative w-full max-w-2xl bg-brand-bg h-full shadow-2xl flex flex-col z-10 overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 md:p-8 bg-gradient-to-r from-brand-light to-brand-white border-b border-brand-accent/30 flex items-start justify-between">
          <div className="space-y-1 pr-6">
            <span className="inline-block text-[10px] font-mono tracking-widest text-brand-primary uppercase font-bold bg-brand-light px-2.5 py-1 rounded-full">
              {condition.category === 'spine_joint' ? 'Spinal & Musculoskeletal Spine Joint' : 'Autonomic Lifestyle Alignment'}
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
              {condition.name} Care Protocol
            </h3>
            <p className="text-slate-600 text-xs md:text-sm italic font-light">
              {condition.subtitle}
            </p>
          </div>
          <button
            id="close-condition-drawer"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-brand-bg">
          {/* Clinical Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand-primary" /> Pathological Description
            </h4>
            <p className="text-brand-text leading-relaxed text-sm md:text-base font-light">
              {condition.description}
            </p>
          </div>

          {/* Root Causes - No Heavy Icons, Clean Typography */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-brand-primary" /> Core Root Causes
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {condition.rootCauses.map((cause, index) => (
                <div 
                  key={index} 
                  className="p-3.5 bg-brand-white rounded-xl border border-slate-100 flex items-start gap-3.5"
                >
                  <span className="font-serif text-sm font-semibold text-brand-primary/80 bg-brand-light w-6 h-6 rounded-full flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-sm text-brand-text font-medium">{cause}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Healing Baba Therapeutic Approach */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2">
              <Target className="w-4 h-4 text-brand-primary" /> Dr. Nitin's Conservative Approach
            </h4>
            <div className="space-y-3">
              {condition.healingBabaApproach.map((approach, index) => (
                <div 
                  key={index} 
                  className="p-4 bg-brand-light/20 border-l-2 border-brand-primary rounded-r-xl space-y-1"
                >
                  <div className="text-xs font-mono font-bold text-brand-dark flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-brand-secondary" /> STRATEGY 0{index + 1}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-light">{approach}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recovery Outlook / Prognosis */}
          <div className="p-5 bg-brand-primary text-brand-white rounded-2xl space-y-2 shadow-md shadow-brand-primary/10">
            <div className="flex items-center gap-2 font-serif font-bold text-lg">
              <HeartPulse className="w-5 h-5 text-brand-accent animate-pulse" /> Clinical Recovery Outlook
            </div>
            <p className="text-xs md:text-sm text-brand-accent/95 leading-relaxed font-light">
              {condition.recoveryOutlook}
            </p>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-6 border-t border-brand-accent/20 bg-brand-white shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase font-mono tracking-wider text-slate-400 block">Root-Cause Restoration</span>
            <span className="font-serif text-brand-dark font-semibold text-xs md:text-sm">No Unnecessary Medications</span>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <a
              id={`call-for-condition-${condition.id}`}
              href="tel:+919695943333"
              className="px-4 py-3.5 bg-brand-light border border-brand-accent hover:bg-brand-primary text-brand-dark hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs md:text-sm"
            >
              <Phone className="w-4 h-4 text-brand-primary hover:text-white shrink-0" /> Call
            </a>
            <button
              id={`book-for-condition-${condition.id}`}
              onClick={onBook}
              className="flex-1 sm:flex-initial px-6 py-3.5 bg-brand-primary hover:bg-brand-secondary text-brand-white font-semibold rounded-xl shadow-md transition-all cursor-pointer text-xs md:text-sm"
            >
              Schedule Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
