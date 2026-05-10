import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, ArrowRight, GraduationCap } from 'lucide-react';
import { COLLEGE_INFO } from '../constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-slate-400 h-auto md:h-16 flex flex-col md:flex-row items-center justify-between px-6 lg:px-10 text-[10px] uppercase tracking-widest flex-shrink-0 border-t border-white/5 py-6 md:py-0">
      <div className="flex flex-col md:flex-row gap-4 md:gap-10 text-center md:text-left mb-6 md:mb-0">
        <span className="font-bold text-white tracking-widest uppercase">© {currentYear} Sri Vivekananda College</span>
        <span className="opacity-60">{COLLEGE_INFO.location}</span>
      </div>
      <div className="flex flex-wrap justify-center gap-6 md:gap-10">
        <Link to="/admissions" className="hover:text-white transition-colors">Terms of Admission</Link>
        <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
        <a 
          href={`https://wa.me/${COLLEGE_INFO.whatsapp.replace('+', '')}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-accent font-black hover:text-white transition-colors flex items-center gap-1"
        >
          Enquire via WhatsApp
        </a>
      </div>
    </footer>
  );
}
