/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { X, BookOpen, Clock, User, ArrowRight, MessageSquare, Phone } from 'lucide-react';
import { BlogPost } from '../types';
import drNitinAgrawal from '../assets/dr_nitin_agrawal.jpg';

interface BlogReaderProps {
  post: BlogPost | null;
  onClose: () => void;
  onConsult: () => void;
}

export default function BlogReader({ post, onClose, onConsult }: BlogReaderProps) {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
      {/* Backdrop clickable zone */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      {/* Slide-over Content Panel */}
      <div 
        id={`blog-reader-${post.id}`}
        className="relative w-full max-w-3xl bg-brand-white h-full shadow-2xl flex flex-col z-10 overflow-hidden"
      >
        {/* Sticky Header with close button */}
        <div className="p-4 border-b border-slate-100 bg-brand-bg shrink-0 flex justify-between items-center px-6">
          <div className="flex items-center gap-2 text-brand-primary text-xs font-mono font-bold uppercase tracking-widest">
            <BookOpen className="w-4 h-4" /> Editorial Magazine
          </div>
          <button
            id="close-blog-reader"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-brand-bg">
          {/* Cover image */}
          <div className="relative h-64 md:h-80 w-full shrink-0 bg-brand-light">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              loading="eager"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1579156286657-39327663f738?q=80&w=800&auto=format&fit=crop';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent" />
          </div>

          <div className="p-6 md:p-10 max-w-2xl mx-auto space-y-6">
            {/* Meta Tags */}
            <div className="flex flex-wrap gap-y-2 gap-x-4 items-center text-xs font-mono text-slate-500 border-b border-slate-100 pb-4">
              <span className="text-brand-primary font-bold uppercase tracking-wider">{post.category}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
              <span>{post.date}</span>
            </div>

            {/* Title */}
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-brand-dark leading-tight">
              {post.title}
            </h3>

            {/* Content Paragraphs */}
            <div className="space-y-6 text-brand-text leading-relaxed text-sm md:text-base font-light">
              {post.content.map((paragraph, index) => {
                // Style first paragraph differently with elegant styling (dropcap style representation)
                if (index === 0) {
                  return (
                    <p key={index} className="text-slate-800 md:text-lg leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-brand-primary first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                      {paragraph}
                    </p>
                  );
                }
                
                // Render other paragraphs
                return (
                  <p key={index} className="text-slate-700">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            {/* Highlighted Quote Block */}
            {post.featuredQuote && (
              <div className="my-8 p-6 bg-brand-light rounded-2xl border-l-4 border-brand-primary text-center italic font-serif text-brand-dark text-lg md:text-xl relative overflow-hidden">
                <span className="absolute top-2 left-4 text-brand-primary/10 text-8xl font-serif select-none pointer-events-none">“</span>
                <p className="relative z-10 leading-relaxed font-semibold">
                  "{post.featuredQuote}"
                </p>
              </div>
            )}

            {/* About the Author Block */}
            <div className="mt-12 p-6 bg-slate-50 border border-slate-100 rounded-3xl flex flex-col sm:flex-row items-center gap-5">
              <img
                src={drNitinAgrawal}
                alt="Dr. Nitin Agrawal"
                className="w-16 h-16 rounded-full object-cover shrink-0 border border-brand-accent/40 shadow-xs"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src = '/dr_nitin_agrawal.jpg';
                }}
              />
              <div className="text-center sm:text-left space-y-1">
                <h5 className="font-serif text-base font-bold text-brand-dark">About the Author: Dr. Nitin Agrawal</h5>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Founder of Healing Baba with over 18 years of clinical expertise. Dr. Nitin combines chiropractic manipulations with advanced acupuncture techniques to solve the root cause of systemic and localized pain.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-6 border-t border-slate-100 bg-brand-white shrink-0 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs uppercase font-mono tracking-wider text-slate-400">Discuss this topic with Dr. Nitin</p>
            <p className="font-serif text-brand-dark font-semibold text-sm">Have a similar condition or need advice?</p>
          </div>
          <div className="flex flex-wrap gap-2 w-full sm:w-auto">
            <a
              id={`call-consult-blog-${post.id}`}
              href="tel:+919695943333"
              className="flex-1 sm:flex-initial px-4 py-3 bg-brand-light border border-brand-accent hover:bg-brand-primary text-brand-dark hover:text-white font-semibold rounded-xl text-xs md:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4 text-brand-primary hover:text-white shrink-0" /> Call
            </a>
            <button
              id={`whatsapp-consult-blog-${post.id}`}
              onClick={() => {
                const text = encodeURIComponent(`Hello Healing Baba, I read your article "${post.title}" on your website and would like to ask a question or schedule a clinical consult.`);
                window.open(`https://wa.me/919695943333?text=${text}`, '_blank');
              }}
              className="flex-1 sm:flex-initial px-4 py-3 border border-slate-200 hover:border-brand-primary text-slate-700 hover:text-brand-primary font-semibold rounded-xl text-xs md:text-sm flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" /> WhatsApp
            </button>
            <button
              id={`book-consult-blog-${post.id}`}
              onClick={onConsult}
              className="flex-1 sm:flex-initial px-5 py-3 bg-brand-primary hover:bg-brand-secondary text-brand-white font-semibold rounded-xl text-xs md:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-brand-primary/10"
            >
              Book Consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
