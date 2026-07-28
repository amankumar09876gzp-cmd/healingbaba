/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Clock, Phone, MessageSquare, ShieldCheck, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';
import { Appointment } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTreatment?: string;
  onBookingSuccess: (booking: Appointment) => void;
}

const TREATMENT_OPTIONS = [
  { id: 'acupuncture', name: 'Advanced Acupuncture Therapy' },
  { id: 'chiropractic', name: 'Chiropractic Alignment & Decompression' },
  { id: 'holistic', name: 'Holistic Integrative Care & Vitals' },
  { id: 'consultation', name: 'Comprehensive Clinical Consultation with Dr. Nitin Agrawal' }
];

export default function BookingModal({ isOpen, onClose, initialTreatment }: BookingModalProps) {
  const [selectedTreatment, setSelectedTreatment] = useState(initialTreatment || 'consultation');

  if (!isOpen) return null;

  const currentTreatment = TREATMENT_OPTIONS.find(t => t.id === selectedTreatment) || TREATMENT_OPTIONS[3];

  const handleWhatsAppBooking = () => {
    const text = encodeURIComponent(
      `Hello Healing Baba, I would like to book an appointment for *${currentTreatment.name}* at your Varanasi clinic.\n\nClinic Timings:\nMon - Sat: 4:30 PM - 8:30 PM\nSunday: Pre-Appointment Only\n\nPlease share the available slot details.`
    );
    window.open(`https://wa.me/919695943333?text=${text}`, '_blank');
    onClose();
  };

  const handleCallBooking = () => {
    window.open('tel:+919695943333', '_self');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        id="booking-modal-container"
        className="relative w-full max-w-lg bg-brand-white rounded-3xl overflow-hidden shadow-2xl border border-brand-accent/30 flex flex-col"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-brand-dark to-slate-900 text-brand-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-primary/20 border border-brand-primary/40 flex items-center justify-center text-brand-primary shrink-0">
              <MessageSquare className="w-5 h-5 text-brand-primary" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">
                Instant WhatsApp Booking
              </h3>
              <p className="text-xs text-brand-accent/90">Direct connection with Healing Baba Clinic Desk</p>
            </div>
          </div>
          <button 
            id="close-booking-modal"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 text-slate-700">
          {/* Treatment Selection */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 block">
              Select Care / Consultation Specialty:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {TREATMENT_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedTreatment(t.id)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between text-xs md:text-sm font-medium ${
                    selectedTreatment === t.id
                      ? 'border-brand-primary bg-brand-light text-brand-dark font-bold shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                  }`}
                >
                  <span>{t.name}</span>
                  {selectedTreatment === t.id && (
                    <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Clinic Timings Card */}
          <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl space-y-2.5">
            <div className="flex items-center gap-2 text-brand-dark font-serif font-bold text-sm">
              <Clock className="w-4 h-4 text-brand-primary" />
              <span>Clinic Opening Hours (Varanasi)</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-700 font-medium pl-6">
              <div className="flex justify-between items-center">
                <span>Monday to Saturday:</span>
                <span className="font-bold text-brand-dark">4:30 PM – 8:30 PM (Evening)</span>
              </div>
              <div className="flex justify-between items-center text-amber-800">
                <span>Sunday:</span>
                <span className="font-bold">Pre-Appointment Only</span>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp CTA Button */}
          <div className="space-y-3 pt-2">
            <button
              id="confirm-whatsapp-booking-btn"
              onClick={handleWhatsAppBooking}
              className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base rounded-2xl shadow-lg shadow-[#25D366]/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white shrink-0" />
              <span>Book Appointment on WhatsApp</span>
            </button>

            <button
              id="confirm-call-booking-btn"
              onClick={handleCallBooking}
              className="w-full py-3.5 bg-brand-light hover:bg-brand-primary text-brand-dark hover:text-white font-bold text-sm rounded-2xl border border-brand-accent/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4.5 h-4.5 text-brand-primary hover:text-white shrink-0" />
              <span>Call Direct: +91 9695943333</span>
            </button>
          </div>

          {/* Location & Doctor badge */}
          <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-brand-primary shrink-0" />
              <span>B38/47-A, Mahmoorganj, Varanasi</span>
            </div>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Dr. Nitin Agrawal</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
