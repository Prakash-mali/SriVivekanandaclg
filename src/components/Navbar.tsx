import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, GraduationCap } from 'lucide-react';
import { COLLEGE_INFO } from '../constants';
import { cn } from '../lib/utils';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Courses', href: '/courses' },
    { name: 'About', href: '/about' },
    { name: 'Admissions', href: '/admissions' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className="h-16 flex items-center justify-between px-6 lg:px-10 bg-white border-b border-card-border sticky top-0 z-50 overflow-hidden">
        <div className="container mx-auto flex items-center justify-between px-0">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-md flex items-center justify-center text-white font-bold text-xl">V</div>
            <div>
              <h1 className="text-sm font-bold leading-tight uppercase tracking-tight text-secondary">Sri Vivekananda</h1>
              <p className="text-[10px] text-primary font-bold uppercase tracking-wider">Degree & PG College</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "transition-colors",
                  location.pathname === link.href ? "text-primary border-b-2 border-primary" : "text-slate-600 hover:text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <Link to="/admissions" className="hidden md:block bg-primary text-white px-5 py-2 rounded-lg font-bold text-sm hover:bg-primary-dark transition-colors shadow-sm">
            Apply Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2 text-secondary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-card-border shadow-lg py-6 z-50">
            <div className="flex flex-col px-6 gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "text-base font-bold py-2 border-b border-slate-50",
                    location.pathname === link.href ? "text-primary" : "text-secondary"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/admissions"
                className="btn-primary w-full mt-4"
                onClick={() => setIsOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
