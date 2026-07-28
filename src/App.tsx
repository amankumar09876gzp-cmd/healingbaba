/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Mail, 
  MessageSquare, 
  Calendar, 
  ChevronDown, 
  ChevronRight, 
  CheckCircle2, 
  Award, 
  Activity, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  HeartPulse, 
  BookOpen, 
  Sparkles, 
  Compass, 
  Menu, 
  X,
  Compass as GlobeIcon
} from 'lucide-react';

import { TREATMENTS, CONDITIONS, RECOVERY_STORIES, FAQS, BLOGS } from './data';
import { Treatment, Condition, BlogPost, Appointment } from './types';

// Importing custom modular overlays
import BookingModal from './components/BookingModal';
import TreatmentDrawer from './components/TreatmentDrawer';
import ConditionDrawer from './components/ConditionDrawer';
import BlogReader from './components/BlogReader';
import { SmtpConfigModal } from './components/SmtpConfigModal';

import drNitinAgrawal from './assets/dr_nitin_agrawal.jpg';

export default function App() {
  // Navigation & General UI states
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'spine_joint' | 'lifestyle'>('spine_joint');
  
  // Interactive Overlays state
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingInitialTreatment, setBookingInitialTreatment] = useState<string | undefined>(undefined);
  const [smtpModalOpen, setSmtpModalOpen] = useState(false);
  
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);
  const [selectedCondition, setSelectedCondition] = useState<Condition | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  
  // FAQ accordion open states
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Local storage bookings tracker
  const [myBookings, setMyBookings] = useState<Appointment[]>([]);
  const [showMyBookingsList, setShowMyBookingsList] = useState(false);

  // Monitor scroll height for header styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    // Load local storage bookings
    const stored = localStorage.getItem('healing_baba_bookings');
    if (stored) {
      try {
        setMyBookings(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing storage', e);
      }
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookingSuccess = (newBooking: Appointment) => {
    setMyBookings(prev => [newBooking, ...prev]);
  };

  const handleBookProgramClick = (treatmentId?: string) => {
    setBookingInitialTreatment(treatmentId);
    setSelectedTreatment(null); // Close treatment drawer if open
    setIsBookingOpen(true);
  };

  const handleBookConditionClick = (conditionId?: string) => {
    setSelectedCondition(null); // Close condition drawer if open
    setIsBookingOpen(true);
  };

  const toggleFaq = (id: string) => {
    if (openFaqId === id) {
      setOpenFaqId(null);
    } else {
      setOpenFaqId(id);
    }
  };

  const triggerCall = () => {
    window.open('tel:+919695943333', '_self');
  };

  const triggerWhatsAppGeneral = () => {
    const text = encodeURIComponent(
      "Hello Healing Baba, I would like to book an appointment for acupuncture/chiropractic treatment at your Varanasi clinic.\n\nClinic Timings:\nMon - Sat: 4:30 PM - 8:30 PM\nSunday: Pre-Appointment Only"
    );
    window.open(`https://wa.me/919695943333?text=${text}`, '_blank');
  };

  const clearBookings = () => {
    if (confirm('Do you want to clear your local appointment records on this browser?')) {
      localStorage.removeItem('healing_baba_bookings');
      setMyBookings([]);
      setShowMyBookingsList(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-accent selection:text-brand-dark">
      
      {/* HEADER */}
      <header 
        id="main-site-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-brand-white/95 backdrop-blur-md shadow-xs border-b border-brand-accent/20 py-4' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo Left */}
          <a href="#hero" className="flex flex-col group">
            <span className="text-2xl font-serif tracking-tighter text-brand-primary font-bold leading-none">
              HEALING BABA
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-brand-text/60 -mt-0.5">
              Varanasi • India
            </span>
          </a>

          {/* Menu Center/Right (Desktop) */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest">
            <a href="#about" className="text-brand-text/85 hover:text-brand-primary transition-all">About</a>
            <a href="#treatments" className="text-brand-text/85 hover:text-brand-primary transition-all">Treatments</a>
            <a href="#conditions" className="text-brand-text/85 hover:text-brand-primary transition-all">Conditions</a>
            <a href="#testimonials" className="text-brand-text/85 hover:text-brand-primary transition-all">Stories</a>
            <a href="#blogs" className="text-brand-text/85 hover:text-brand-primary transition-all">Insights</a>
            <a href="#contact" className="text-brand-text/85 hover:text-brand-primary transition-all">Contact</a>
          </nav>

          {/* Actions Right */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            {myBookings.length > 0 && (
              <button
                id="my-bookings-trigger"
                onClick={() => setShowMyBookingsList(true)}
                className="relative p-2.5 bg-brand-light text-brand-dark hover:bg-brand-accent rounded-full transition-all flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer"
                title="View active bookings"
              >
                <Calendar className="w-4 h-4 text-brand-primary" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-secondary text-brand-white text-[10px] rounded-full flex items-center justify-center font-sans">
                  {myBookings.length}
                </span>
              </button>
            )}

            {/* Email SMTP Setup trigger button */}
            <button
              id="smtp-config-trigger"
              onClick={() => setSmtpModalOpen(true)}
              className="p-2.5 bg-slate-100 hover:bg-brand-primary text-slate-700 hover:text-white rounded-full transition-all flex items-center justify-center cursor-pointer border border-slate-200"
              title="Gmail SMTP Setup & Receiver Config"
            >
              <Mail className="w-4 h-4 shrink-0" />
            </button>

            {/* Direct Phone Call for Appointment Link */}
            <a
              id="header-phone-call"
              href="tel:+919695943333"
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-brand-primary/25 bg-brand-light/60 hover:bg-brand-primary text-brand-dark hover:text-brand-white transition-all group cursor-pointer"
              title="Call for Appointment: +91 9695943333"
            >
              <div className="w-7 h-7 rounded-full bg-brand-primary group-hover:bg-brand-white text-brand-white group-hover:text-brand-primary flex items-center justify-center transition-colors shrink-0">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="text-[8px] uppercase tracking-wider font-semibold text-slate-500 group-hover:text-brand-white/80 transition-colors">
                  Call for Appointment
                </span>
                <span className="font-bold text-xs font-mono text-brand-primary group-hover:text-brand-white transition-colors">
                  +91 9695943333
                </span>
              </div>
            </a>

            <button
              id="whatsapp-header-action"
              onClick={triggerWhatsAppGeneral}
              className="p-2.5 text-slate-600 hover:text-brand-primary hover:bg-brand-light rounded-full transition-all cursor-pointer border border-slate-100"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5 fill-[#25D366] text-[#25D366] shrink-0" />
            </button>
            
            <button
              id="book-btn-header"
              onClick={triggerWhatsAppGeneral}
              className="bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-full flex items-center space-x-2 transition-all text-xs font-bold uppercase tracking-widest cursor-pointer shadow-sm shadow-[#25D366]/20"
            >
              <MessageSquare className="w-4 h-4 fill-white shrink-0" />
              <span>Book on WhatsApp</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              id="mobile-header-call-btn"
              href="tel:+919695943333"
              className="p-2 bg-brand-primary text-white rounded-full transition-all shadow-xs flex items-center justify-center cursor-pointer"
              aria-label="Call for Appointment"
              title="Call +91 9695943333"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              id="mobile-header-wa-btn"
              onClick={triggerWhatsAppGeneral}
              className="p-2 bg-[#25D366] text-white rounded-full transition-all shadow-xs flex items-center justify-center cursor-pointer"
              aria-label="Book on WhatsApp"
              title="Book on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-brand-dark hover:bg-brand-light rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-y-0 right-0 w-4/5 max-w-xs bg-brand-white z-50 shadow-2xl p-6 flex flex-col justify-between border-l border-brand-accent/20">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <span className="font-serif text-lg font-bold text-brand-dark">Navigation</span>
              <button 
                id="close-mobile-menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 bg-slate-50 text-slate-500 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                About Clinic
              </a>
              <a 
                href="#treatments" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                Our Treatments
              </a>
              <a 
                href="#conditions" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                Conditions Helped
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                Recovery Stories
              </a>
              <a 
                href="#blogs" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                Read Insights
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-brand-text hover:text-brand-primary transition-all py-1.5 block"
              >
                Get in Touch
              </a>
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-slate-100">
            <button
              id="smtp-mobile-drawer"
              onClick={() => {
                setMobileMenuOpen(false);
                setSmtpModalOpen(true);
              }}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl text-center text-sm flex items-center justify-center gap-2 cursor-pointer border border-slate-200"
            >
              <Mail className="w-4 h-4 text-brand-primary shrink-0" />
              <span>Gmail SMTP Email Setup</span>
            </button>
            <a
              id="call-mobile-drawer"
              href="tel:+919695943333"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-brand-primary text-brand-white font-semibold rounded-xl text-center text-sm flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>Call: +91 9695943333</span>
            </a>
            <button
              id="whatsapp-mobile-action"
              onClick={() => {
                setMobileMenuOpen(false);
                triggerWhatsAppGeneral();
              }}
              className="w-full py-3.5 bg-[#25D366] text-white font-bold rounded-xl text-center text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" /> Book on WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* SECTION 1: HERO */}
      <section 
        id="hero"
        className="pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center overflow-hidden relative"
      >
        {/* Background Decor */}
        <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-gradient-to-br from-brand-light to-transparent rounded-full filter blur-[100px] -z-10 opacity-60 pointer-events-none" />
        <div className="absolute -top-10 -left-10 text-[200px] font-serif text-brand-primary opacity-[0.03] select-none pointer-events-none">HB</div>

        <div className="lg:col-span-7 space-y-8 text-left z-10">
          <div className="space-y-4">
            <h1 className="font-serif text-[64px] md:text-[90px] lg:text-[110px] leading-[0.85] font-bold text-brand-dark uppercase tracking-tighter">
              PAIN-FREE <br />
              BANARAS
            </h1>
            <p className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-brand-primary mt-4 ml-12 md:ml-24">
              Starts Here
            </p>
          </div>

          <p className="font-sans text-slate-600 text-lg leading-relaxed border-l-2 border-brand-accent pl-6 max-w-xl">
            Advanced Acupuncture & Chiropractic Care focused on root cause recovery, not temporary relief. Experience India’s leading holistic wellness center.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 md:gap-6 pt-2">
            <button
              id="hero-whatsapp-main-btn"
              onClick={triggerWhatsAppGeneral}
              className="px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold uppercase tracking-widest text-xs transition-all cursor-pointer shadow-lg shadow-[#25D366]/20 flex items-center gap-2.5 rounded-2xl"
            >
              <MessageSquare className="w-5 h-5 fill-white shrink-0" />
              <span>Book via WhatsApp</span>
            </button>
            
            <a
              id="hero-call-btn"
              href="tel:+919695943333"
              className="px-6 py-4 border-2 border-brand-primary/30 bg-brand-light/80 hover:bg-brand-primary text-brand-dark hover:text-white font-bold uppercase tracking-widest text-xs transition-all flex items-center gap-2 cursor-pointer rounded-2xl"
            >
              <Phone className="w-4 h-4 text-brand-primary hover:text-white shrink-0" />
              <span>Call: +91 9695943333</span>
            </a>
          </div>

          {/* Clinic Hours Info */}
          <div className="p-4 bg-brand-light/50 border border-brand-accent/30 rounded-2xl max-w-xl space-y-1 text-xs">
            <div className="flex items-center gap-2 text-brand-dark font-serif font-bold">
              <Clock className="w-4 h-4 text-brand-primary" />
              <span>Clinic Opening Hours (Varanasi)</span>
            </div>
            <p className="text-slate-700 pl-6">
              <strong className="text-brand-dark">Mon – Sat:</strong> 4:30 PM – 8:30 PM (Evening) | <strong className="text-amber-800">Sunday:</strong> Pre-Appointment Only
            </p>
          </div>

          {/* Visual Trust Badge */}
          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500 font-mono">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-brand-primary" /> Certified Spine Specialist</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-brand-primary" /> 18+ Years Clinic Longevity</span>
          </div>
        </div>

        {/* Hero Portrait Right */}
        <div className="lg:col-span-5 relative w-full h-[500px] lg:h-[580px] flex items-end">
          <div className="absolute inset-0 bg-brand-light rounded-bl-[120px] lg:-mr-24 mb-24 z-0"></div>
          <div className="absolute bottom-0 right-0 w-full h-[85%] z-10 flex items-end">
            <img
              src={drNitinAgrawal}
              alt="Dr. Nitin Agrawal Portrait"
              className="w-full h-full object-cover rounded-bl-[120px] shadow-lg"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = '/dr_nitin_agrawal.jpg';
              }}
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: THE HEALING BABA PHILOSOPHY */}
      <section 
        id="about"
        className="py-20 md:py-28 bg-brand-white border-y border-brand-accent/10"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Core Clinical Philosophy
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-dark">
              Restoring Biological Integrity Without Drugs
            </h2>
            <div className="w-16 h-1 bg-brand-primary mx-auto rounded-full" />
            <p className="text-slate-600 font-light leading-relaxed text-sm md:text-base">
              Healing Baba was founded on a simple principle: true pain resolution requires correcting mechanical misalignment and energetic blockages at their source.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="p-8 rounded-3xl bg-brand-bg border border-brand-accent/20 space-y-4 hover:border-brand-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center text-brand-primary">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-dark">Advanced Acupuncture</h3>
              <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                Precision meridian stimulation to decrease localized nerve inflammation, stimulate endogenous endorphin secretion, and restore organ bio-energetics.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-bg border border-brand-accent/20 space-y-4 hover:border-brand-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center text-brand-primary">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-dark">Chiropractic Alignment</h3>
              <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                Targeted vertebral decompression and spinal adjustment relieving sciatic nerve compression, disc protrusion, and posture-induced structural strain.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-bg border border-brand-accent/20 space-y-4 hover:border-brand-primary/40 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-brand-light flex items-center justify-center text-brand-primary">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-dark">Integrative Diagnostics</h3>
              <p className="text-xs md:text-sm text-slate-600 font-light leading-relaxed">
                Thorough physical evaluation by Dr. Nitin Agrawal mapping posture, nerve conduction, muscle tone, and vital organ wellness parameters.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: TREATMENTS OFFERED */}
      <section id="treatments" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Clinical Specializations
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark">
              Our Core Therapies
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-light">
              Scientifically proven, drug-free clinical treatment programs tailored to individual health profiles.
            </p>
          </div>
          
          <button
            id="book-via-wa-treatments-top"
            onClick={triggerWhatsAppGeneral}
            className="px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-md shrink-0"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Book on WhatsApp</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TREATMENTS.map((treatment) => (
            <div 
              key={treatment.id}
              className="bg-brand-white rounded-3xl overflow-hidden border border-brand-accent/20 shadow-xs hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-brand-light">
                  <img 
                    src={treatment.image} 
                    alt={treatment.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop';
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-brand-dark/80 backdrop-blur-xs text-brand-white text-[10px] font-mono px-3 py-1 rounded-full uppercase tracking-wider">
                    {treatment.duration}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                      {treatment.title}
                    </h3>
                    <p className="text-xs text-brand-primary font-medium mt-0.5">
                      {treatment.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-light">
                    {treatment.intro}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center gap-2">
                <button
                  id={`learn-treatment-${treatment.id}`}
                  onClick={() => setSelectedTreatment(treatment)}
                  className="flex-1 py-3 bg-brand-light hover:bg-brand-accent text-brand-dark font-semibold text-xs rounded-xl transition-colors text-center cursor-pointer"
                >
                  View Details
                </button>

                <button
                  id={`book-treatment-${treatment.id}`}
                  onClick={() => {
                    const text = encodeURIComponent(`Hello Healing Baba, I would like to book a consultation for *${treatment.title}* at your Varanasi clinic.`);
                    window.open(`https://wa.me/919695943333?text=${text}`, '_blank');
                  }}
                  className="p-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl transition-colors cursor-pointer"
                  title="Book on WhatsApp"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: CONDITIONS HELPED */}
      <section id="conditions" className="py-20 md:py-28 bg-brand-white border-y border-brand-accent/10 text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Targeted Recovery
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark">
              Conditions We Treat
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-light">
              From chronic sciatica and slip disc to lifestyle migraine and digestive disorders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONDITIONS.map((condition) => (
              <div 
                key={condition.id}
                onClick={() => setSelectedCondition(condition)}
                className="p-6 rounded-3xl bg-brand-bg border border-brand-accent/20 hover:border-brand-primary/50 transition-all cursor-pointer group space-y-4 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-brand-primary uppercase tracking-wider bg-brand-light px-3 py-1 rounded-full">
                    {condition.category === 'spine_joint' ? 'Spine & Joint' : 'Lifestyle Care'}
                  </span>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                </div>

                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {condition.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium italic mt-0.5">
                    {condition.subtitle}
                  </p>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-light">
                  {condition.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: RECOVERY STORIES */}
      <section id="testimonials" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 text-left">
        <div className="space-y-12">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Verified Patient Outcomes
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark">
              Recovery Stories
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-light">
              Read how patients across Banaras and Purvanchal reclaimed their active life without surgical intervention.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RECOVERY_STORIES.map((story) => (
              <div key={story.id} className="p-8 rounded-3xl bg-brand-white border border-brand-accent/20 shadow-xs space-y-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {'★'.repeat(5)}
                  </div>
                  <p className="text-sm text-slate-700 italic leading-relaxed font-serif">
                    "{story.quote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <strong className="text-brand-dark font-bold block">{story.name}</strong>
                    <span className="text-slate-400 font-mono text-[10px]">{story.condition} • {story.city}</span>
                  </div>
                  <span className="text-brand-primary font-bold text-[10px] bg-brand-light px-2.5 py-1 rounded-md">
                    {story.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: INSIGHTS & BLOGS */}
      <section id="blogs" className="py-20 md:py-28 bg-brand-white border-t border-brand-accent/10 text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Clinical Insights
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-brand-dark">
              Health Articles & Knowledge
            </h2>
            <p className="text-slate-600 text-sm md:text-base font-light">
              Understand the science behind acupuncture, spine alignment, posture correction, and holistic wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOGS.map((blog) => (
              <div 
                key={blog.id} 
                onClick={() => setSelectedBlog(blog)}
                className="rounded-3xl bg-brand-bg border border-brand-accent/20 overflow-hidden shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-brand-light">
                    <img 
                      src={blog.image} 
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1579156286657-39327663f738?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                    <div className="absolute top-4 left-4 bg-brand-primary text-white text-[10px] font-mono px-3 py-1 rounded-full uppercase">
                      {blog.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <span className="text-[10px] font-mono text-slate-400">{blog.readTime} • By {blog.author}</span>
                    <h3 className="font-serif text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 font-light">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 text-xs font-bold text-brand-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQS */}
      <section id="faqs" className="py-20 md:py-28 max-w-4xl mx-auto px-6 text-left">
        <div className="space-y-10">
          <div className="text-center space-y-4">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
              Patient Questions
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div 
                key={faq.id}
                className="border border-brand-accent/30 rounded-2xl bg-brand-white overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left font-serif font-bold text-base md:text-lg text-brand-dark flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-brand-primary transition-transform ${openFaqId === faq.id ? 'rotate-180' : ''}`} />
                </button>
                {openFaqId === faq.id && (
                  <div className="px-6 pb-6 text-xs md:text-sm text-slate-600 font-light leading-relaxed border-t border-slate-100 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section 
        id="final-cta"
        className="py-24 bg-brand-white text-center space-y-12 max-w-7xl mx-auto px-6 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-light/30 via-transparent to-brand-light/20 rounded-[3rem] -z-10" />

        <div className="max-w-3xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
            Begin Your Recovery Pathway
          </span>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-brand-dark leading-tight tracking-tight">
            Your Healing Journey <br />
            <span className="calligraphy-accent text-brand-secondary font-normal block mt-2">Starts Here</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
            Take the first definitive step toward a pain-free life. Connect directly with our clinic desk on WhatsApp or call us now.
          </p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
          <button
            id="cta-whatsapp-main"
            onClick={triggerWhatsAppGeneral}
            className="flex-1 py-4 px-6 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold rounded-2xl shadow-lg shadow-[#25D366]/20 transition-all flex items-center justify-center gap-2.5 cursor-pointer text-sm"
          >
            <MessageSquare className="w-5 h-5 fill-white shrink-0" />
            <span>Book on WhatsApp</span>
          </button>
          
          <a
            id="cta-call"
            href="tel:+919695943333"
            className="flex-1 py-4 px-6 bg-slate-900 hover:bg-slate-800 text-brand-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2.5 cursor-pointer text-sm"
          >
            <Phone className="w-4.5 h-4.5" /> Call: +91 9695943333
          </a>
        </div>
      </section>

      {/* CONTACT & DIRECTORIES MAP SECTION */}
      <section 
        id="contact"
        className="py-20 md:py-24 bg-brand-bg border-t border-slate-200/60 text-left"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Info Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-brand-primary block">
                Connect Directly
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark">
                Clinic Location
              </h2>
              <p className="text-slate-600 text-sm md:text-base font-light">
                Our main advanced healthcare facility is conveniently located near Englishiya Line Crossing in the heart of historic Varanasi.
              </p>
            </div>

            <div className="space-y-5 font-sans">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase font-mono tracking-wider text-slate-400 block">Clinic Address</span>
                  <p className="text-sm text-brand-dark font-semibold mt-1">
                    Ground Floor, Super Plaza Complex, Englishiya Line Crossing, Vidyapeeth Rd, Varanasi, Uttar Pradesh 221002
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-primary shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase font-mono tracking-wider text-slate-400 block">Immediate Call Desk</span>
                  <a href="tel:+919695943333" className="text-base text-brand-dark font-bold hover:text-brand-primary transition-colors flex items-center gap-2 mt-1">
                    <span>+91 9695943333</span>
                    <span className="text-[10px] bg-brand-light text-brand-primary font-mono uppercase px-2 py-0.5 rounded-md font-bold">Call Now</span>
                  </a>
                  <p className="text-xs text-slate-500 mt-1">Direct Helpline for Clinical Appointments</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-primary shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase font-mono tracking-wider text-slate-400 block">Clinic Opening Hours</span>
                  <p className="text-sm text-brand-dark font-bold mt-1">
                    Monday to Saturday: 4:30 PM – 8:30 PM
                  </p>
                  <p className="text-xs text-amber-800 font-semibold mt-0.5">
                    Sunday: By Pre-Appointment Only
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Google Maps Launch */}
            <div className="pt-2">
              <a
                id="google-maps-btn"
                href="https://maps.google.com/?q=Healing+Baba+Super+Plaza+Complex+Englishiya+Line+Crossing+Vidyapeeth+Rd+Varanasi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-brand-white border border-slate-200 text-slate-700 hover:text-brand-primary hover:border-brand-primary text-xs md:text-sm font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <GlobeIcon className="w-4 h-4 text-brand-primary" /> Navigate via Google Maps
              </a>
            </div>
          </div>

          {/* Right Column: Instant WhatsApp Booking Card (Form Removed) */}
          <div className="lg:col-span-7 bg-brand-white rounded-3xl border border-brand-accent/30 p-8 shadow-lg relative flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#25D366]/10 text-[#25D366] text-xs font-mono font-bold uppercase tracking-wider">
                <MessageSquare className="w-4 h-4 fill-[#25D366]" /> Direct WhatsApp Desk
              </div>
              
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-brand-dark">
                Instant Appointment Booking
              </h3>
              
              <p className="text-slate-600 text-sm font-light leading-relaxed">
                Skip lengthy registration forms! Connect with Healing Baba clinic desk directly on WhatsApp for instant slot availability, consultation guidance, and appointment confirmation.
              </p>
            </div>

            {/* Clinic Opening Timings Box */}
            <div className="p-5 bg-brand-light/60 border border-brand-accent/40 rounded-2xl space-y-2">
              <div className="flex items-center gap-2 text-brand-dark font-serif font-bold text-sm">
                <Clock className="w-4 h-4 text-brand-primary" />
                <span>Clinic Opening Schedule (Varanasi)</span>
              </div>
              <div className="grid grid-cols-1 gap-1 text-xs text-slate-700 font-medium pl-6">
                <div className="flex justify-between items-center">
                  <span>Monday to Saturday:</span>
                  <span className="font-bold text-brand-dark">04:30 PM – 08:30 PM (Evening)</span>
                </div>
                <div className="flex justify-between items-center text-amber-800">
                  <span>Sunday:</span>
                  <span className="font-bold">By Pre-Appointment Only</span>
                </div>
              </div>
            </div>

            {/* Big Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                id="contact-whatsapp-direct-btn"
                onClick={triggerWhatsAppGeneral}
                className="w-full py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base rounded-2xl shadow-xl shadow-[#25D366]/20 transition-all flex items-center justify-center gap-3 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-white shrink-0" />
                <span>Book Appointment on WhatsApp</span>
              </button>

              <a
                id="contact-call-direct-btn"
                href="tel:+919695943333"
                className="w-full py-3.5 bg-brand-dark hover:bg-slate-900 text-brand-white font-bold text-sm rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4.5 h-4.5 text-brand-primary shrink-0" />
                <span>Call Directly: +91 9695943333</span>
              </a>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-100">
              <span>Dr. Nitin Agrawal • Senior Consultant</span>
              <span>Fast WhatsApp Response</span>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer 
        id="main-site-footer"
        className="bg-brand-dark text-slate-300 py-16 border-t border-brand-primary/10 text-left relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0F9D58_1px,transparent_1px),linear-gradient(to_bottom,#0F9D58_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-5 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 relative z-10">
          
          {/* Col 1: Brand details */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-brand-white shadow-sm">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg font-bold tracking-tight text-brand-white">
                HEALING BABA
              </span>
            </div>
            
            <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed">
              Varanasi’s advanced natural healthcare facility combining advanced clinical Acupuncture and Chiropractic spinal care to establish lasting root-cause pain recovery.
            </p>

            <div className="space-y-1 font-mono text-[10px]">
              <span className="text-slate-500 uppercase block">DIRECTOR & SENIOR PHYSICIAN</span>
              <span className="text-brand-accent font-bold block">Dr. Nitin Agrawal</span>
              <span className="text-slate-400 block">18+ Years Clinical Experience</span>
            </div>
          </div>

          {/* Col 2: Treatments */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="font-serif text-base font-bold text-brand-white tracking-wide">
              Clinical Care
            </h4>
            <ul className="space-y-2.5 text-xs">
              {TREATMENTS.map(t => (
                <li key={t.id}>
                  <button
                    id={`footer-treatment-${t.id}`}
                    onClick={() => setSelectedTreatment(t)}
                    className="hover:text-brand-primary transition-colors text-slate-400 cursor-pointer block text-left"
                  >
                    {t.title}
                  </button>
                </li>
              ))}
              <li>
                <button
                  id="footer-special-consult"
                  onClick={triggerWhatsAppGeneral}
                  className="hover:text-brand-primary transition-colors text-slate-400 cursor-pointer block text-left"
                >
                  Clinical Assessment
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Conditions */}
          <div className="lg:col-span-2.5 space-y-4">
            <h4 className="font-serif text-base font-bold text-brand-white tracking-wide">
              Conditions Resolved
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-xs">
              {CONDITIONS.slice(0, 5).map(c => (
                <li key={c.id}>
                  <button
                    id={`footer-condition-${c.id}`}
                    onClick={() => setSelectedCondition(c)}
                    className="hover:text-brand-primary transition-colors text-slate-400 cursor-pointer block text-left"
                  >
                    {c.name} Care Protocol
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Schedule */}
          <div className="lg:col-span-3 space-y-4 font-sans text-xs">
            <h4 className="font-serif text-base font-bold text-brand-white tracking-wide">
              Clinic Consultation
            </h4>
            
            <div className="space-y-3 text-slate-400 font-light">
              <div className="space-y-0.5">
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 block">Clinic Opening Hours:</span>
                <p className="font-medium text-slate-300">Monday to Saturday: 04:30 PM – 08:30 PM</p>
                <p className="text-amber-400 font-medium text-[11px]">Sunday: By Pre-Appointment Only</p>
              </div>

              <div className="space-y-0.5 pt-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 block">Varanasi Location:</span>
                <p className="text-slate-300">Ground Floor, Super Plaza Complex, Englishiya Line Crossing, Vidyapeeth Rd, Varanasi, Uttar Pradesh 221002</p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500 block">Appointment Helpline:</span>
                <a 
                  href="tel:+919695943333" 
                  className="inline-flex items-center gap-2 text-xs text-brand-white font-bold hover:text-brand-primary transition-colors bg-brand-primary/20 px-3 py-2 rounded-lg border border-brand-primary/30"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                  <span>Call: +91 9695943333</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Brand signature & Copyright bar */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12 pt-6 border-t border-slate-800/80 text-[10px] font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Healing Baba Clinic. All Rights Reserved. Ethical Clinical Practice.</p>
          <div className="flex gap-4">
            <a href="https://maps.google.com/?q=Healing+Baba+Super+Plaza+Complex+Englishiya+Line+Crossing+Vidyapeeth+Rd+Varanasi" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors">Google Maps</a>
            <span>•</span>
            <button onClick={triggerWhatsAppGeneral} className="hover:text-brand-primary transition-colors cursor-pointer">WhatsApp Desk</button>
            <span>•</span>
            <button onClick={() => alert('Designed exclusively for Healing Baba Varanasi by Bangalore Healthcare Branding Group.')} className="hover:text-brand-white transition-colors cursor-pointer">Agency Credit</button>
          </div>
        </div>
      </footer>

      {/* MODAL / DRAWER INTERACTIVE LAYERS */}

      {/* Appointment Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialTreatment={bookingInitialTreatment}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Treatment Drawer */}
      <TreatmentDrawer
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
        onBook={(treatmentId) => handleBookProgramClick(treatmentId)}
      />

      {/* Condition Drawer */}
      <ConditionDrawer
        condition={selectedCondition}
        onClose={() => setSelectedCondition(null)}
        onBook={handleBookConditionClick}
      />

      {/* Blog Article Reader */}
      <BlogReader
        post={selectedBlog}
        onClose={() => setSelectedBlog(null)}
        onConsult={() => {
          setSelectedBlog(null);
          triggerWhatsAppGeneral();
        }}
      />

      {/* My Local Appointments Slide-over Tracker Pane */}
      {showMyBookingsList && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setShowMyBookingsList(false)} />
          <div className="relative w-full max-w-md bg-brand-bg h-full shadow-2xl flex flex-col z-10 p-6 overflow-hidden">
            <div className="flex justify-between items-center pb-4 border-b border-slate-200">
              <h3 className="font-serif text-xl font-bold text-brand-dark flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-primary" /> Active Bookings
              </h3>
              <button
                id="close-my-bookings"
                onClick={() => setShowMyBookingsList(false)}
                className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {myBookings.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-slate-500 text-sm">No scheduled clinical bookings found on this browser.</p>
                </div>
              ) : (
                myBookings.map((booking) => (
                  <div 
                    key={booking.id}
                    className="p-4 bg-brand-white rounded-2xl border border-brand-accent/30 space-y-3 relative shadow-xs"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono font-bold text-slate-400 block">RESERVATION ID</span>
                        <span className="font-serif text-brand-dark font-bold text-sm">{booking.id}</span>
                      </div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-primary bg-brand-light px-2.5 py-0.5 rounded-full">
                        Locked In
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-700">
                      <p><strong className="text-slate-500">Patient:</strong> {booking.patientName} ({booking.age} yrs)</p>
                      <p><strong className="text-slate-500">Program:</strong> {booking.treatmentType}</p>
                      <p className="font-semibold text-brand-dark bg-brand-light/40 p-2 rounded-lg flex items-center gap-1.5 mt-2">
                        <Clock className="w-3.5 h-3.5 text-brand-primary" /> 
                        {new Date(booking.slotDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {booking.slotTime}
                      </p>
                    </div>

                    <button
                      id={`whatsapp-confirm-pane-${booking.id}`}
                      onClick={() => {
                        const text = encodeURIComponent(`Hello Healing Baba, I am checking the status of my scheduled booking ID: ${booking.id} for ${booking.patientName}.`);
                        window.open(`https://wa.me/919695943333?text=${text}`, '_blank');
                      }}
                      className="w-full py-2 bg-[#25D366] text-brand-white font-bold text-center rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-brand-white text-[#25D366]" /> Chat to Confirm
                    </button>
                  </div>
                ))
              )}
            </div>

            {myBookings.length > 0 && (
              <div className="pt-4 border-t border-slate-200">
                <button
                  id="clear-bookings-btn"
                  onClick={clearBookings}
                  className="w-full py-3 bg-red-50 text-red-700 border border-red-100 hover:bg-red-100 transition-colors rounded-xl font-medium text-xs cursor-pointer"
                >
                  Clear Browser Booking History
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FLOATING ACTION BUTTONS (CALL + WHATSAPP) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col sm:flex-row items-end sm:items-center gap-3 pointer-events-auto">
        {/* Floating Call Button */}
        <a
          id="floating-call-now"
          href="tel:+919695943333"
          className="bg-brand-primary hover:bg-brand-dark text-brand-white px-4 py-3 rounded-full shadow-2xl flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-105 group cursor-pointer border border-brand-accent/30"
          aria-label="Call for Appointment"
          title="Call for Appointment: +91 9695943333"
        >
          <Phone className="w-5 h-5 animate-pulse text-white shrink-0" />
          <div className="flex flex-col text-left leading-none">
            <span className="text-[8px] uppercase tracking-wider text-brand-accent font-mono font-semibold">Call for Appointment</span>
            <span className="font-mono text-xs font-bold text-white mt-0.5">+91 9695943333</span>
          </div>
        </a>

        {/* Floating WhatsApp Button */}
        <button
          id="floating-whatsapp"
          onClick={triggerWhatsAppGeneral}
          className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer"
          title="Book on WhatsApp"
        >
          <MessageSquare className="w-5 h-5 fill-white text-[#25D366] shrink-0" />
        </button>
      </div>

      {/* SMTP CONFIG & TESTER MODAL */}
      <SmtpConfigModal 
        isOpen={smtpModalOpen} 
        onClose={() => setSmtpModalOpen(false)} 
      />

    </div>
  );
}
