import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, GraduationCap, Briefcase, ChevronRight, Filter, BookOpen } from 'lucide-react';
import { COURSES } from '../constants';
import { SEO } from '../components/SEO';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export default function Courses() {
  const [activeTab, setActiveTab] = useState<'all' | 'ug' | 'pg'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUG = COURSES.undergraduate.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredPG = COURSES.postgraduate.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      <SEO 
        title="Our Courses | Degree & PG Programs" 
        description="Explore the wide range of Bachelor's and Master's programs at Sri Vivekananda Degree And PG College. BCA, B.Sc, M.Sc Organic Chemistry and more."
      />

      {/* Hero Banner */}
      <section className="bg-secondary py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 opacity-30 -z-0" />
        <div className="container mx-auto px-4 relative z-10 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">Academic Programs</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Discover specialized degree and postgraduate courses designed to provide academic depth and industrial relevance.
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="sticky top-[72px] md:top-[104px] z-30 bg-white border-b border-gray-100 shadow-sm py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex bg-slate-100 p-1.5 rounded-xl w-full lg:w-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-bold transition-all flex-1 lg:flex-none",
                  activeTab === 'all' ? "bg-white text-primary shadow-sm" : "text-text-muted hover:text-secondary"
                )}
              >
                All Programs
              </button>
              <button
                onClick={() => setActiveTab('ug')}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-bold transition-all flex-1 lg:flex-none",
                  activeTab === 'ug' ? "bg-white text-primary shadow-sm" : "text-text-muted hover:text-secondary"
                )}
              >
                Undergraduate
              </button>
              <button
                onClick={() => setActiveTab('pg')}
                className={cn(
                  "px-6 py-2 rounded-lg text-sm font-bold transition-all flex-1 lg:flex-none",
                  activeTab === 'pg' ? "bg-white text-primary shadow-sm" : "text-text-muted hover:text-secondary"
                )}
              >
                Postgraduate
              </button>
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search for courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <div className="container mx-auto px-4 py-16 space-y-24">
        {/* Undergraduate Section */}
        {(activeTab === 'all' || activeTab === 'ug') && (
          <div className="space-y-12">
            <div className="flex items-center gap-4 border-l-4 border-primary pl-6">
              <h2 className="text-3xl font-bold text-secondary tracking-tight">Undergraduate Programs</h2>
            </div>
            
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredUG.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
              {filteredUG.length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-400">
                  No undergraduate courses found matching your search.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Postgraduate Section */}
        {(activeTab === 'all' || activeTab === 'pg') && (
          <div className="space-y-12">
            <div className="flex items-center gap-4 border-l-4 border-accent pl-6">
              <h2 className="text-3xl font-bold text-secondary tracking-tight">Postgraduate Programs</h2>
            </div>
            
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredPG.map((course) => (
                <CourseCard key={course.id} course={course} type="pg" />
              ))}
              {filteredPG.length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-400">
                  No postgraduate courses found matching your search.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CourseCard({ course, type = 'ug' }: { course: any, type?: 'ug' | 'pg' }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bento-card group flex flex-col p-8"
    >
      <div className="space-y-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-4">
          <div className={cn(
            "p-3 rounded-2xl",
            type === 'ug' ? "bg-blue-50 text-primary" : "bg-green-50 text-accent"
          )}>
            <GraduationCap size={28} />
          </div>
          <span className="text-[10px] font-black px-3 py-1 bg-slate-100 rounded-full uppercase tracking-widest text-slate-500">
            {course.duration}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors leading-tight">
            {course.name}
          </h3>
          <span className="inline-block text-[11px] font-bold text-text-muted uppercase tracking-wider">
            {course.category}
          </span>
        </div>

        <div className="space-y-4 py-6 border-y border-card-border">
          <div className="flex items-start gap-3">
            <BookOpen size={16} className="text-primary mt-1 shrink-0" />
            <div className="space-y-1">
              <span className="text-[10px] font-black text-secondary uppercase tracking-widest block">Eligibility</span>
              <p className="text-xs text-text-muted leading-relaxed">{course.eligibility}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Briefcase size={16} className="text-accent mt-1 shrink-0" />
            <div className="space-y-1">
              <span className="text-[10px] font-black text-secondary uppercase tracking-widest block">Careers</span>
              <p className="text-xs text-text-muted leading-relaxed line-clamp-2">{course.opportunities.join(', ')}</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-text-muted leading-relaxed flex-grow">
          {course.description}
        </p>

        <div className="pt-4 mt-auto">
          <Link to="/admissions" className="btn-primary w-full py-3.5 group-hover:shadow-md">
            Apply Now <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
