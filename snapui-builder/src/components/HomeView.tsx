import { ArrowDown, Mail, ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '../data';
import { Project } from '../types';

interface HomeViewProps {
  setActiveSection: (section: string) => void;
  onSelectProject: (project: Project) => void;
}

export default function HomeView({ setActiveSection, onSelectProject }: HomeViewProps) {
  const handleViewProjects = () => {
    setActiveSection('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactMe = () => {
    setActiveSection('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeaturedClick = (item: typeof featuredProjects[0]) => {
    // Cast appropriately to trigger modal
    const mockProject: Project = {
      id: item.id,
      title: item.title,
      subtitle: item.description,
      category: item.category,
      tags: item.tags,
      description: item.detailDescription,
      detailDescription: item.detailDescription,
      image: item.image,
      span: 'large',
      client: item.client,
      role: item.role,
      period: item.period,
      challenge: 'Redefine the application interactions and establish unified layout standards.',
      solution: 'Crafted a seamless user experience prioritizing visual hierarchy, modern spring physics, and high contrast.',
      results: [
        'Enhanced interface interaction score',
        'Accelerated subjective processing speed',
        'Pristine typographic pairing'
      ]
    };
    onSelectProject(mockProject);
  };

  return (
    <div id="home-view-container" className="flex flex-col gap-24 md:gap-32">
      {/* 1. Hero Section with dynamic mesh background */}
      <section className="mesh-gradient min-h-[85vh] flex items-center justify-center rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-sm border border-secondary/5 mt-4">
        <div className="absolute inset-0 bg-background/10 backdrop-blur-[1px]" />
        
        <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center relative z-10">
          
          {/* Availability pill */}
          <div
            id="hero-availability-pill"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-fixed-dim/20 border border-primary-fixed mb-8 animate-pulse-slow shadow-sm"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-ping" />
            <span className="font-sans text-xs font-semibold text-primary uppercase tracking-wider">
              Available for new opportunities
            </span>
          </div>

          {/* Main Display Typography */}
          <h1
            id="hero-title"
            className="font-sans text-4xl md:text-7xl font-extrabold text-on-surface leading-tight tracking-tight max-w-4xl mb-6"
          >
            Digital Product Designer
          </h1>

          {/* Supporting Narrative */}
          <p
            id="hero-description"
            className="font-sans text-base md:text-xl text-on-surface-variant max-w-2xl mb-12 leading-relaxed"
          >
            Crafting premium, minimal, and highly functional digital experiences. Bridging the gap between aesthetic beauty and rigorous usability.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto" id="hero-actions">
            <button
              id="hero-btn-projects"
              onClick={handleViewProjects}
              className="px-8 py-4 bg-primary text-on-primary rounded-full font-sans text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary-container hover:text-on-primary-container hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowDown size={16} />
            </button>
            <button
              id="hero-btn-contact"
              onClick={handleContactMe}
              className="px-8 py-4 bg-surface-container-lowest text-on-surface border border-outline-variant rounded-full font-sans text-sm font-semibold hover:bg-surface-container-low hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Let's Talk
            </button>
          </div>
        </div>
      </section>

      {/* 2. Featured Projects Section */}
      <section className="px-2" id="featured-projects-section">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="font-sans text-2xl md:text-3.5xl font-bold text-on-surface tracking-tight mb-2">
              Featured Work
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant">
              A selection of recent design systems and applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6" id="featured-projects-grid">
            {featuredProjects.map((item, index) => {
              // First is large (col-span-8), second is small (col-span-4)
              const colSpan = index === 0 ? 'md:col-span-8' : 'md:col-span-4';
              return (
                <div
                  key={item.id}
                  id={`featured-card-${item.id}`}
                  onClick={() => handleFeaturedClick(item)}
                  className={`group block ${colSpan} bg-surface-container-low rounded-2xl overflow-hidden ambient-shadow border border-secondary/5 hover:-translate-y-1 hover:shadow-xl transition-all duration-500 cursor-pointer`}
                >
                  {/* Aspect constrained images */}
                  <div className="h-[280px] md:h-[400px] w-full overflow-hidden relative bg-secondary-container">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-sans text-lg md:text-xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="font-sans text-xs md:text-sm text-on-surface-variant">
                          {item.category}
                        </p>
                      </div>
                      <span className="p-2 bg-surface-container-lowest group-hover:bg-primary group-hover:text-on-primary rounded-full text-outline transition-all duration-300">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Immersive Let's Build CTA Card */}
      <section className="px-2" id="exceptional-cta-section">
        <div className="relative bg-primary-fixed/20 rounded-2xl p-8 md:p-20 border border-primary-fixed ambient-shadow overflow-hidden text-center">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-fixed-dim/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="font-sans text-2xl md:text-4xl font-extrabold text-on-surface mb-6 tracking-tight">
              Let's build something exceptional.
            </h2>
            <p className="font-sans text-sm md:text-base text-on-surface-variant mb-8 leading-relaxed">
              Currently accepting new projects. Whether you have a specific idea or just want to explore possibilities, I'd love to hear from you.
            </p>
            <button
              id="cta-get-in-touch"
              onClick={handleContactMe}
              className="inline-flex px-8 py-4 bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container rounded-full font-sans text-sm font-semibold items-center gap-2 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Mail size={16} />
              <span>Get in touch</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
