import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award, CheckCircle, Users, GraduationCap, Building2, History } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COLLEGE_INFO } from '../constants';

const stats = [
  { label: 'Total Students', value: '1500+', icon: Users },
  { label: 'Expert Faculty', value: '45+', icon: GraduationCap },
  { label: 'Total Courses', value: '12+', icon: Building2 },
  { label: 'Years of Legacy', value: '15+', icon: History },
];

export default function About() {
  return (
    <div className="bg-white min-h-screen pt-20 overflow-hidden">
      <SEO 
        title="About Us | History, Mission & Vision" 
        description="Learn about the history, mission, and vision of Sri Vivekananda Degree And PG College. Our commitment to academic excellence in Srungavarapukota."
      />

      {/* Breadcrumb / Hero */}
      <section className="bg-slate-50 py-20 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Institution</span>
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary">
            Academic Excellence Since Foundation
          </h1>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Sri Vivekananda Degree And PG College has been a cornerstone of higher education in Srungavarapukota, dedicated to nurturing talent and shaping future leaders.
          </p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">A Legacy of Learning</h2>
                <p className="text-text-muted leading-relaxed">
                  Established with a profound commitment to educational empowerment, Sri Vivekananda Degree And PG College (SVDC) serves as a premier co-educational institution in Srungavarapukota, Vizianagaram. Our journey began with a simple mission: to make high-quality, professional education accessible to students from all walks of life.
                </p>
                <p className="text-text-muted leading-relaxed">
                  Over the years, we have expanded our curriculum from foundational science courses to modern computer applications and advanced postgraduate programs. Our campus has grown into a vibrant community of scholars, researchers, and aspiring professionals.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-gray-100 space-y-2">
                    <stat.icon className="text-primary mb-2" size={24} />
                    <div className="text-2xl font-bold text-secondary">{stat.value}</div>
                    <div className="text-xs font-semibold text-text-muted uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/legacy/800/800" 
                  alt="College Legacy" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-primary p-8 rounded-2xl shadow-xl text-white hidden md:block">
                < Award size={48} className="mb-4" />
                <h4 className="font-bold text-xl uppercase italic">Excellence Pillar</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-secondary text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-12 rounded-3xl bg-white/5 border border-white/10 space-y-6">
              <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold">Our Mission</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                To provide accessible, high-quality education that integrates academic learning with professional skills, fostering an environment where students can achieve their full potential and contribute meaningfully to society.
              </p>
            </div>
            
            <div className="p-12 rounded-3xl bg-white/5 border border-white/10 space-y-6">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center text-accent">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold">Our Vision</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                To be a lead institution in the region, recognized for academic excellence, innovative teaching, and producing globally competent professionals who lead with integrity and social responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-white shadow-xl border border-gray-100 flex flex-col md:flex-row">
            <div className="md:w-1/3 bg-gray-100">
              <img 
                src="https://picsum.photos/seed/principal/400/600" 
                alt="Principal" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="md:w-2/3 p-12 space-y-6">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">A Message from the desk of Principal</span>
              <h3 className="text-3xl font-bold">Leading with Purpose</h3>
              <p className="text-text-muted italic leading-relaxed">
                "Welcome to Sri Vivekananda Degree And PG College. We believe that education is not just about earning a degree, but about expanding horizons and building character. Our institution is dedicated to creating a holistic learning experience where every student is mentored to excel."
              </p>
              <div className="pt-4">
                <h4 className="font-bold text-secondary">Dr. S. Rama Rao</h4>
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Principal, SVDC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Our Core Values</h2>
            <p className="text-text-muted">These principles guide our every interaction and define our academic culture.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: 'Integrity', desc: 'Upholding the highest moral and ethical standards.' },
              { title: 'Excellence', desc: 'Striving for superior performance in all pursuits.' },
              { title: 'Discipline', desc: 'Fostering a focused and structured learning environment.' },
              { title: 'Service', desc: 'Committed to the welfare of students and society.' }
            ].map((v, i) => (
              <div key={i} className="p-8 text-center space-y-4 border border-gray-50 rounded-2xl bg-white hover:shadow-xl transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                  <CheckCircle size={24} />
                </div>
                <h4 className="text-xl font-bold group-hover:text-primary">{v.title}</h4>
                <p className="text-text-muted text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
