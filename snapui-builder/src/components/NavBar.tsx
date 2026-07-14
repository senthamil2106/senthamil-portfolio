import { useState, useEffect } from 'react';
import { Menu, X, Code, ExternalLink } from 'lucide-react';

interface NavBarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function NavBar({ activeSection, setActiveSection }: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="top-navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-outline-variant shadow-sm py-4'
          : 'bg-background/85 backdrop-blur-md border-b border-secondary/10 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          id="nav-logo"
          onClick={() => handleNavClick('home')}
          className="font-sans text-xl md:text-2xl font-bold text-on-surface hover:opacity-80 transition-opacity flex items-center gap-2 cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
          <span>Portfolio</span>
        </button>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex gap-8 items-center" id="desktop-nav-links">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`font-sans text-sm tracking-wide font-medium relative py-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      id={`nav-indicator-${item.id}`}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Desktop Trailing Contact Button */}
        <div className="hidden md:block">
          <button
            id="nav-contact-btn"
            onClick={() => handleNavClick('contact')}
            className={`font-sans text-sm font-medium px-6 py-3 rounded-full transition-all duration-300 cursor-pointer ${
              activeSection === 'contact'
                ? 'bg-primary-container text-on-primary-container shadow-md'
                : 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container shadow-sm hover:shadow-md hover:-translate-y-0.5'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-on-surface p-2 hover:bg-surface-container rounded-full transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Overlay & Panel */}
      {isOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-0 top-20 bg-background/98 z-40 md:hidden animate-fade-in flex flex-col justify-between p-8"
        >
          <ul className="flex flex-col gap-6" id="mobile-nav-links">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    id={`mobile-nav-link-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`font-sans text-2xl font-semibold w-full text-left py-2 flex items-center justify-between cursor-pointer ${
                      isActive ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </button>
                </li>
              );
            })}
            <li>
              <button
                id="mobile-nav-link-contact"
                onClick={() => handleNavClick('contact')}
                className={`font-sans text-2xl font-semibold w-full text-left py-2 flex items-center justify-between cursor-pointer ${
                  activeSection === 'contact' ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                <span>Contact</span>
                {activeSection === 'contact' && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
              </button>
            </li>
          </ul>

          {/* Mobile Footer Meta */}
          <div className="border-t border-outline-variant pt-6" id="mobile-nav-footer">
            <p className="font-sans text-xs text-on-surface-variant">
              © 2026 Portfolio. Digital Product Designer.
            </p>
          </div>
        </div>
      )}
    </nav>
  );
}
