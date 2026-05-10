import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Maximize2, Camera, Palette, Users, GraduationCap } from 'lucide-react';
import { SEO } from '../components/SEO';
import { cn } from '../lib/utils';

const categories = ['All', 'Campus', 'Labs', 'Events', 'Students'];

const items = [
  { id: 1, category: 'Campus', title: 'Main Building', image: 'https://picsum.photos/seed/campus1/800/600' },
  { id: 2, category: 'Labs', title: 'Computer Lab', image: 'https://picsum.photos/seed/lab1/800/600' },
  { id: 3, category: 'Events', title: 'Annual Day', image: 'https://picsum.photos/seed/event1/800/600' },
  { id: 4, category: 'Students', title: 'Library Study', image: 'https://picsum.photos/seed/student_lib/800/600' },
  { id: 5, category: 'Campus', title: 'Entrance Gate', image: 'https://picsum.photos/seed/campus2/800/600' },
  { id: 6, category: 'Labs', title: 'Science Lab', image: 'https://picsum.photos/seed/lab2/800/600' },
  { id: 7, category: 'Events', title: 'Seminar Hall', image: 'https://picsum.photos/seed/event2/800/600' },
  { id: 8, category: 'Students', title: 'Graduation Ceremony', image: 'https://picsum.photos/seed/grad/800/600' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<null | typeof items[0]>(null);

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="bg-white min-h-screen pt-20">
      <SEO 
        title="Campus Gallery | SVDC Moments" 
        description="View the vibrant campus life, modern labs, classrooms, and events at Sri Vivekananda Degree And PG College."
      />

      {/* Header */}
      <section className="bg-slate-50 py-20 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center space-y-6">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Visual Tour</span>
          <h1 className="text-4xl md:text-6xl font-bold">Campus Life in Pictures</h1>
          <p className="text-text-muted max-w-2xl mx-auto text-lg">
            Explore our state-of-the-art facilities and catch a glimpse of the academic and extra-curricular activities at SVDC.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-[72px] md:top-[104px] z-30 bg-white/80 backdrop-blur-md py-6 border-b border-gray-100">
        <div className="container mx-auto px-4 flex justify-center gap-3 md:gap-6 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                activeCategory === cat ? "bg-primary text-white shadow-lg" : "bg-slate-100 text-text-muted hover:bg-slate-200"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all"
                  onClick={() => setSelectedImage(item)}
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-primary font-bold text-xs uppercase tracking-widest mb-1">{item.category}</span>
                    <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity group-hover:translate-x-0 translate-x-2 text-white">
                    <Maximize2 size={20} />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-secondary/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
              <X size={40} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="max-w-5xl w-full relative"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title} 
                className="w-full rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="mt-6 flex justify-between items-end text-white">
                <div className="space-y-1">
                  <span className="text-primary font-bold uppercase tracking-widest text-sm">{selectedImage.category}</span>
                  <h2 className="text-2xl md:text-3xl font-bold">{selectedImage.title}</h2>
                </div>
                <p className="text-slate-400 text-sm hidden md:block italic">Official SVDC Campus Photography</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Stats Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Camera, label: 'Photos Taken', val: '500+' },
              { icon: Palette, label: 'Events Covered', val: '50+' },
              { icon: Users, label: 'Happy Students', val: '1500+' },
              { icon: GraduationCap, label: 'Successful Grads', val: '10k+' }
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-3">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary mx-auto">
                  <stat.icon size={24} />
                </div>
                <div className="text-2xl font-bold text-secondary">{stat.val}</div>
                <div className="text-xs font-bold text-text-muted uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
