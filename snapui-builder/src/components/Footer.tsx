import { Linkedin, Github, Compass, Twitter, ArrowUp } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const handleLogoClick = () => {
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { name: 'LinkedIn', icon: <Linkedin size={16} />, href: 'https://linkedin.com' },
    { name: 'GitHub', icon: <Github size={16} />, href: 'https://github.com' },
    { name: 'Dribbble', icon: <Compass size={16} />, href: 'https://dribbble.com' },
    { name: 'Twitter', icon: <Twitter size={16} />, href: 'https://twitter.com' },
  ];

  return (
    <footer id="portfolio-footer" className="bg-surface-container-low border-t border-secondary/10 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo & Brand Title */}
          <button
            id="footer-logo-btn"
            onClick={handleLogoClick}
            className="font-sans text-xl font-bold text-on-surface hover:opacity-80 transition-opacity flex items-center gap-2 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
            <span>Portfolio</span>
          </button>

          {/* Social Links */}
          <div className="flex gap-6 items-center flex-wrap justify-center" id="footer-social-links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                referrerPolicy="no-referrer"
                className="font-sans text-xs text-tertiary opacity-80 hover:opacity-100 hover:text-primary transition-all flex items-center gap-1.5 py-1 px-2 hover:bg-surface-container-lowest rounded-full"
              >
                {social.icon}
                <span>{social.name}</span>
              </a>
            ))}
          </div>

          {/* Copyright Metadata */}
          <div className="flex items-center gap-4 text-xs text-secondary" id="footer-copyright-and-top">
            <span>© 2026 Portfolio. All rights reserved.</span>
            <button
              id="scroll-to-top-btn"
              onClick={handleScrollTop}
              className="p-2 bg-surface-container-lowest rounded-full hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-sm cursor-pointer"
              title="Scroll to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
