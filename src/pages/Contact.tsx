import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Globe, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COLLEGE_INFO } from '../constants';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact Message:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      <SEO 
        title="Contact Us | Location & Support" 
        description="Have questions? Reach out to Sri Vivekananda Degree And PG College. Contact details, office timings, and Google Maps location in Srungavarapukota."
      />

      {/* Header */}
      <section className="bg-secondary py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 opacity-30 -z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Reach out to us</span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">We're Here to Help You Succeed</h1>
            <p className="text-slate-400 text-lg">
              Have questions about admissions, courses, or campus life? Our team is available to assist you with everything you need.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-16 relative z-20 pb-24">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          {[
            { icon: Phone, title: 'Call Us', val: COLLEGE_INFO.phone, sub: 'Mon-Sat, 9am - 5pm', color: 'text-blue-500', bg: 'bg-blue-50', link: `tel:${COLLEGE_INFO.phone}` },
            { icon: Mail, title: 'Email Us', val: COLLEGE_INFO.email, sub: 'Official academic enquiries', color: 'text-green-500', bg: 'bg-green-50', link: `mailto:${COLLEGE_INFO.email}` },
            { icon: MapPin, title: 'Visit Us', val: 'Srungavarapukota', sub: 'Vizianagaram, AP - 535145', color: 'text-orange-500', bg: 'bg-orange-50', link: 'https://maps.google.com' }
          ].map((card, i) => (
            <a 
              key={i} 
              href={card.link}
              target={card.link.startsWith('http') ? '_blank' : undefined}
              className="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center text-center space-y-4 border border-gray-50 hover:shadow-2xl transition-all hover:-translate-y-1 group"
            >
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110", card.bg, card.color)}>
                <card.icon size={32} />
              </div>
              <h3 className="text-lg font-bold text-secondary uppercase tracking-wider">{card.title}</h3>
              <p className="text-xl font-bold text-secondary font-display italic">{card.val}</p>
              <span className="text-xs font-semibold text-text-muted">{card.sub}</span>
            </a>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-24">
          {/* Contact Form */}
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Send us a Message</h2>
              <p className="text-text-muted">Feel free to drop us a line using the form below. We'll get back to you as soon as possible.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-300"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-300"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-300"
                  placeholder="Admission Query / Documentation / Jobs"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-secondary uppercase tracking-widest ml-1">Your Message</label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none placeholder:text-slate-300"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full py-5 text-lg shadow-xl shadow-primary/20"
              >
                Send Message <Send size={20} />
              </button>

              {submitted && (
                <div className="p-5 bg-accent/10 border border-accent/20 rounded-2xl text-accent font-bold text-center">
                  Message sent successfully! We'll get back to you shortly.
                </div>
              )}
            </form>
          </div>

          {/* Map & Office Timings */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Find Us on Campus</h2>
              <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-xl grayscale hover:grayscale-0 transition-all duration-700 border border-gray-100">
                <iframe
                  title="SVDC Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15175.603399999999!2d83.14999999999999!3d18.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39712a2a2a2a2a%3A0x7a7a7a7a7a7a7a7a!2sSrungavarapukota%2C%20Andhra%20Pradesh%20535145!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                  className="w-full h-full border-none"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-slate-50 space-y-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-1">Office Hours</h4>
                  <p className="text-sm text-text-muted">Monday - Saturday</p>
                  <p className="text-sm font-bold text-secondary font-display italic">9:00 AM - 5:00 PM</p>
                </div>
              </div>
              <div className="p-8 rounded-3xl bg-slate-50 space-y-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-accent">
                  <Globe size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary uppercase tracking-widest text-xs mb-1">Digital Presence</h4>
                  <div className="flex gap-4">
                    <a href="#" className="text-text-muted hover:text-primary transition-colors"><MessageCircle size={20} /></a>
                    <a href="#" className="text-text-muted hover:text-primary transition-colors"><Mail size={20} /></a>
                    <a href="#" className="text-text-muted hover:text-primary transition-colors font-bold text-xs uppercase underline">Website</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-primary text-white flex justify-between items-center group cursor-pointer">
              <div className="space-y-1">
                <h4 className="font-bold text-sm uppercase tracking-widest opacity-80">Urgent Queries?</h4>
                <p className="text-xl font-bold font-display italic">Chat with Admission Team</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                <ArrowRight size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Utility for concatenating tailwind classes if needed in this file
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
