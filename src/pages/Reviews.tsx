import React from 'react';
import { Star, Quote, ThumbsUp, MessageSquare, Award } from 'lucide-react';
import { TESTIMONIALS, COLLEGE_INFO } from '../constants';
import { SEO } from '../components/SEO';

export default function Reviews() {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      <SEO 
        title="Student Reviews & Feedback" 
        description="Read what our students, parents, and alumni have to say about Sri Vivekananda Degree And PG College. 3.9/5 Average Rating based on 174 reviews."
      />

      {/* Header Section */}
      <section className="bg-white py-24 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Community Voices</span>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">Hear from our Students & Parents</h1>
              <p className="text-text-muted text-lg leading-relaxed">
                We take immense pride in the feedback from our college community. Their success stories and experiences drive us to maintain the highest standards of education.
              </p>
            </div>
            
            <div className="bg-secondary p-12 rounded-[2rem] text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              <Award className="mx-auto text-primary" size={64} />
              <div className="space-y-2">
                <div className="text-6xl font-bold italic">{COLLEGE_INFO.rating}</div>
                <div className="flex justify-center gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={28} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-slate-400 font-medium uppercase tracking-widest text-xs">Overall rating based on {COLLEGE_INFO.reviewCount} Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <ReviewCard key={idx} review={t} />
            ))}
            {[
              {
                name: "Anil Kumar",
                role: "Parent",
                content: "Very safe campus and dedicated morning classes. The transportation facility is a big plus for students coming from far.",
                rating: 5,
              },
              {
                name: "Meghana S.",
                role: "B.Sc Student",
                content: "The library collection is excellent. I found all my reference books easily. Highly recommended for science stream.",
                rating: 4,
              },
              {
                name: "Prabhash V.",
                role: "BCA Alumnus",
                content: "Started my coding journey here. The foundation I got at SVDC helped me clear my initial tech interviews with confidence.",
                rating: 5,
              }
            ].map((t, idx) => (
              <ReviewCard key={idx + 10} review={t} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ReviewCard({ review }: { review: any }) {
  return (
    <div className="p-10 rounded-[2rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col items-start h-full">
      <Quote className="text-primary mb-8 opacity-20 group-hover:opacity-100 transition-opacity" size={40} />
      <div className="flex gap-1 text-yellow-400 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} />
        ))}
      </div>
      <p className="text-text-muted text-lg leading-relaxed italic mb-10 flex-grow">"{review.content}"</p>
      <div className="flex items-center gap-4 pt-8 border-t border-gray-50 w-full">
        <div className="w-14 h-14 rounded-full bg-slate-100 overflow-hidden ring-4 ring-slate-50">
          <img src={`https://picsum.photos/seed/${review.name}/200/200`} alt={review.name} referrerPolicy="no-referrer" />
        </div>
        <div>
          <h4 className="font-bold text-secondary text-lg">{review.name}</h4>
          <span className="text-xs font-bold text-primary uppercase tracking-widest">{review.role}</span>
        </div>
      </div>
    </div>
  );
}
