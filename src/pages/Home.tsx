import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, CheckCircle, GraduationCap, Users, BookOpen, Building2, Trophy, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COLLEGE_INFO, FACILITIES, TESTIMONIALS, COURSES } from '../constants';
import { SEO } from '../components/SEO';
import { cn } from '../lib/utils';

const highlights = [
  { label: '174+', sub: 'Student Reviews', icon: Star },
  { label: "Bachelors & PG", sub: 'Programs Offered', icon: GraduationCap },
  { label: 'Co-Education', sub: 'Inclusive Campus', icon: Users },
  { label: 'Exp. Faculty', sub: 'Placement Support', icon: Trophy },
];

export default function Home() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <SEO 
        title="Quality Education in Vizianagaram" 
        description="Sri Vivekananda Degree And PG College provides career-focused undergraduate and postgraduate programs in Srungavarapukota, Vizianagaram."
      />

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="grid grid-cols-12 gap-6">
          
          {/* Hero Section (Bento Large) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 lg:col-span-8 bento-card-dark flex flex-col justify-center min-h-[500px]"
          >
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none select-none">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
                <path d="M0,0 L100,0 L100,100 Z" fill="#0B5ED7" />
              </svg>
            </div>
            
            <div className="relative z-10 space-y-6">
              <span className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block">
                Est. 1994 • Vizianagaram
              </span>
              <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] max-w-xl italic font-display">
                Empowering Students Through <span className="text-primary">Quality Education</span>
              </h2>
              <p className="text-slate-300 text-lg max-w-lg leading-relaxed">
                Career-focused undergraduate and postgraduate programs designed for the modern world in Srungavarapukota.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/courses" className="bg-white text-secondary px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg hover:bg-slate-50 transition-colors">
                  Explore Courses
                </Link>
                <Link to="/admissions" className="border border-slate-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-white/10 transition-all flex items-center gap-2">
                  Apply Now <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats Bento */}
          <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bento-card flex flex-col justify-center items-center text-center py-10"
            >
              <div className="flex text-yellow-500 mb-2">
                {[1, 2, 3, 4].map(i => <Star key={i} size={20} fill="currentColor" />)}
                <Star size={20} className="opacity-30" />
              </div>
              <p className="text-5xl font-bold text-secondary">3.9</p>
              <p className="text-xs text-text-muted uppercase font-bold tracking-widest mt-2">{COLLEGE_INFO.reviewCount}+ Student Reviews</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-primary rounded-3xl p-8 flex flex-col justify-center text-white shadow-lg relative overflow-hidden"
            >
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
              <p className="text-xs uppercase font-bold tracking-widest opacity-80 mb-2">Academic Programs</p>
              <p className="text-3xl font-bold leading-tight">Bachelors & Postgraduate</p>
              <div className="mt-6 h-1.5 w-full bg-white/20 rounded-full">
                <div className="h-full w-4/5 bg-white rounded-full"></div>
              </div>
              <p className="text-[11px] mt-3 font-semibold opacity-90 uppercase tracking-wide">Admissions Open 2024-25</p>
            </motion.div>
          </div>

          {/* Facilities Row (Bento Grid) */}
          <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.slice(0, 4).map((fac, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="bento-card flex gap-4 items-center group cursor-default"
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300",
                  idx % 2 === 0 ? "bg-blue-50 text-primary group-hover:bg-primary group-hover:text-white" : "bg-green-50 text-accent group-hover:bg-accent group-hover:text-white"
                )}>
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-secondary">{fac.title}</h4>
                  <p className="text-[11px] text-text-muted leading-tight mt-0.5">{fac.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* About Section (Shifted to Bento) */}
          <div className="col-span-12 lg:col-span-12 grid lg:grid-cols-12 gap-6 mt-6">
             <div className="lg:col-span-5 bento-card p-0 h-[400px]">
                <img 
                  src="https://picsum.photos/seed/college_about_bento/1200/1200" 
                  alt="Campus" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
             </div>
             <div className="lg:col-span-7 bento-card flex flex-col justify-center space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold">Years of Educational <span className="text-primary italic">Excellence</span></h2>
                <p className="text-text-muted text-lg leading-relaxed">
                  Sri Vivekananda Degree And PG College stands as a beacon of academic excellence in Srungavarapukota. With experienced faculty and modern placement support, we transform students into professionals.
                </p>
                <div className="flex gap-4">
                  <Link to="/about" className="btn-primary">Learn More</Link>
                  <Link to="/gallery" className="btn-outline">View Gallery</Link>
                </div>
             </div>
          </div>

        </div>
      </main>

      {/* Course Preview */}
      <section className="bg-slate-50 py-24 mt-12">
        <div className="container mx-auto px-4">
           {/* Rest of the sections remain structured similarly but with updated bento classes */}
           <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="space-y-4 max-w-2xl">
              <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Programs</span>
              <h2 className="text-4xl md:text-5xl font-bold">Featured Academic Courses</h2>
            </div>
            <Link to="/courses" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all mb-4">
              View All Courses <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {COURSES.undergraduate.map((course) => (
              <div key={course.id} className="bento-card group h-full flex flex-col p-0">
                <div className="h-48 overflow-hidden relative">
                  <img src={`https://picsum.photos/seed/${course.id}_bento/600/400`} alt={course.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {course.category}
                  </div>
                </div>
                <div className="p-8 space-y-4 flex flex-grow flex-col">
                  <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{course.name}</h3>
                  <p className="text-text-muted text-sm line-clamp-2">{course.description}</p>
                  <div className="pt-4 mt-auto">
                    <Link to="/courses" className="btn-outline w-full py-2 text-sm">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
