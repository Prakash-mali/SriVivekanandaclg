import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, CheckCircle, Info, HelpCircle, Send, PhoneCall } from 'lucide-react';
import { SEO } from '../components/SEO';
import { COLLEGE_INFO } from '../constants';

export default function Admissions() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Admission Enquiry:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const steps = [
    { title: 'Inquiry', desc: 'Submit an online enquiry or visit our campus for details.' },
    { title: 'Counseling', desc: 'Meet our academic counselors to choose the right course.' },
    { title: 'Verification', desc: 'Submit required documents for academic verification.' },
    { title: 'Fee Payment', desc: 'Pay the admission fee to secure your seat.' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      <SEO 
        title="Admissions | Join Sri Vivekananda Degree College" 
        description="Start your academic journey with Sri Vivekananda Degree And PG College. Learn about our admission process, eligibility, and required documents."
      />

      {/* Page Header */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary tracking-tight">Admission process</h1>
          <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            Your bridge to a bright future starts here. Follow our simple admission process to secure your enrollment.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Step-by-Step Guide */}
            <section className="bento-card p-10 space-y-10">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <Info size={20} />
                  </div>
                  Enrolment Journey
                </h2>
                <p className="text-text-muted">A clear, step-by-step path to becoming a student at SVDC.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {steps.map((step, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-card-border space-y-4 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 font-black text-6xl text-slate-200 group-hover:text-primary/5 transition-colors -z-0">
                      0{i + 1}
                    </div>
                    <h3 className="text-lg font-bold relative z-10 text-secondary">{step.title}</h3>
                    <p className="text-text-muted text-sm leading-relaxed relative z-10">{step.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Eligibility & Documents */}
            <div className="grid md:grid-cols-2 gap-8">
               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bento-card space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CheckCircle size={22} className="text-accent" />
                    Eligibility Criteria
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'UG: Min. 50% in Intermediate (10+2)',
                      'PG: Valid B.Sc degree in relevant field',
                      'As per Andhra Pradesh Govt. norms',
                      'Specific qualification for Specialization'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-text-muted py-2 border-b border-card-border last:border-none">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
               </motion.div>

               <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bento-card border-accent/20 space-y-6">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <FileText size={22} className="text-primary" />
                    Required Documents
                  </h3>
                  <ul className="space-y-3">
                    {[
                      'SSC / 10th Marks Memo',
                      'Intermediate / 10+2 Marks Memo',
                      'Transfer Certificate (TC)',
                      'Passport size Photos (4 Nos)'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-text-muted py-2 border-b border-card-border last:border-none">
                        <div className="w-2 h-2 bg-accent rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
               </motion.div>
            </div>
            
            {/* FAQ Bento */}
            <section className="bento-card-dark bg-secondary p-10 space-y-8">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <HelpCircle size={24} className="text-primary" />
                Admission FAQs
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { q: 'Is there any transport facility?', a: 'Yes, we provide bus services connecting Srungavarapukota to nearby villages.' },
                  { q: 'What are the college timings?', a: 'Classes usually run from 9:00 AM to 4:00 PM.' }
                ].map((faq, i) => (
                  <div key={i} className="space-y-3">
                    <h4 className="font-bold text-primary tracking-tight">{faq.q}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Form */}
          <div className="lg:col-span-4">
            <div className="sticky top-[104px] bento-card border-primary/20 space-y-8 py-10">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-secondary">Quick Enquiry</h3>
                <p className="text-sm text-text-muted leading-relaxed">Submit your details and get academic counseling for the 2024-25 session.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-card-border rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-card-border rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                    placeholder="+91 00000 00000"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-secondary uppercase tracking-widest ml-1">Course Interested</label>
                  <select
                    required
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-card-border rounded-2xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all appearance-none"
                  >
                    <option value="">Select Course</option>
                    <option value="BCA">BCA</option>
                    <option value="BSc-MCCS">B.Sc (M.C.Cs)</option>
                    <option value="BSc-BZC">B.Sc (B.Z.C)</option>
                    <option value="MSc">M.Sc Organic Chemistry</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitted}
                    className="btn-primary w-full py-4 text-sm font-bold shadow-xl shadow-primary/20 tracking-wide uppercase"
                  >
                    {submitted ? 'Enquiry Sent' : 'Start Application'} <Send size={16} />
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-accent/5 text-accent rounded-2xl text-[11px] font-bold text-center border border-accent/10"
                  >
                    Thank you! We'll contact you within 24 hours.
                  </motion.div>
                )}
              </form>

              <div className="pt-6 border-t border-card-border space-y-4">
                <p className="text-[10px] font-bold text-center text-text-muted uppercase tracking-widest">Office Support</p>
                <a href={`tel:${COLLEGE_INFO.phone}`} className="flex items-center justify-center gap-3 text-secondary font-black text-lg hover:text-primary transition-colors">
                  <PhoneCall size={20} /> {COLLEGE_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
