/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, CheckCircle, Clock, ShieldCheck, ArrowRight, Phone } from 'lucide-react';
import { Treatment } from '../types';

interface TreatmentDrawerProps {
  treatment: Treatment | null;
  onClose: () => void;
  onBook: (treatmentId: string) => void;
}

export default function TreatmentDrawer({ treatment, onClose, onBook }: TreatmentDrawerProps) {
  if (!treatment) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      {/* Backdrop clickable zone */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Slide-over Content Panel */}
      <div 
        id={`treatment-drawer-${treatment.id}`}
        className="relative w-full max-w-2xl bg-brand-bg h-full shadow-2xl flex flex-col z-10 overflow-hidden"
      >
        {/* Sticky Header with image */}
        <div className="relative h-64 md:h-80 shrink-0 bg-brand-light">
          <img
            src={treatment.image}
            alt={treatment.title}
            className="w-full h-full object-cover"
            loading="eager"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-black/30" />
          
          <button
            id="close-treatment-drawer"
            onClick={onClose}
            className="absolute top-6 right-6 p-2 bg-black/40 text-brand-white hover:bg-black/70 rounded-full transition-all cursor-pointer border border-brand-white/10"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-brand-primary text-brand-white uppercase tracking-wider mb-2">
              <Clock className="w-3.5 h-3.5" /> {treatment.duration}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-brand-white drop-shadow-xs">
              {treatment.title}
            </h3>
            <p className="text-brand-accent text-sm md:text-base mt-1 italic font-light">
              {treatment.subtitle}
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-brand-bg">
          {/* Quote Block */}
          <div className="border-l-4 border-brand-primary pl-4 py-1 italic text-slate-700 md:text-lg font-serif">
            "{treatment.quote}"
          </div>

          {/* Intro & Details */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-bold text-brand-dark">
              Clinical Overview
            </h4>
            <p className="text-brand-text leading-relaxed font-light text-sm md:text-base">
              {treatment.intro}
            </p>
            <p className="text-brand-text leading-relaxed text-sm md:text-base">
              {treatment.details}
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="space-y-4">
            <h4 className="font-serif text-xl font-bold text-brand-dark">
              Physiological Recovery Benchmarks
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {treatment.benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className="p-4 bg-brand-white rounded-xl border border-brand-accent/20 flex items-start gap-3 shadow-xs hover:border-brand-primary/40 transition-colors"
                >
                  <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-brand-text font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recovery Expectation */}
          <div className="p-5 bg-brand-light/30 border border-brand-accent/40 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-brand-dark font-serif font-bold text-lg">
              <ShieldCheck className="w-5 h-5 text-brand-primary" /> Prognosis & Recovery Timelines
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {treatment.recoveryExpectation}
            </p>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-6 border-t border-brand-accent/20 bg-brand-white shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase font-mono tracking-wider text-slate-400 block">Personalized Care</span>
            <span className="font-serif text-brand-dark font-semibold text-sm">Consultation with Dr. Nitin Agrawal</span>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <a
              id={`call-from-drawer-${treatment.id}`}
              href="tel:+919695943333"
              className="px-4 py-3.5 bg-brand-light border border-brand-accent hover:bg-brand-primary text-brand-dark hover:text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs md:text-sm"
            >
              <Phone className="w-4 h-4 text-brand-primary hover:text-white shrink-0" /> Call
            </a>
            <button
              id={`book-from-drawer-${treatment.id}`}
              onClick={() => onBook(treatment.id)}
              className="flex-1 sm:flex-initial px-6 py-3.5 bg-brand-primary hover:bg-brand-secondary text-brand-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-xs md:text-sm"
            >
              Book Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
