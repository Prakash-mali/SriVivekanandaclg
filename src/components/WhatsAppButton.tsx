import React from 'react';
import { MessageCircle } from 'lucide-react';
import { COLLEGE_INFO } from '../constants';

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${COLLEGE_INFO.whatsapp.replace('+', '')}?text=Hi,%20I'm%20interested%20in%20admissions%20at%20Sri%20Vivekananda%20Degree%20College.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle size={28} fill="white" />
      <span className="absolute right-full mr-3 bg-white text-secondary px-3 py-1.5 rounded-lg text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity shadow-lg pointer-events-none whitespace-nowrap">
        Chat with Admissions
      </span>
    </a>
  );
}
