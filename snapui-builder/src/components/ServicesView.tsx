import { Compass, Cpu, Layers, Code, Quote } from 'lucide-react';
import { services, testimonials } from '../data';

export default function ServicesView() {
  // Map string icon names to standard safe Lucide components
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass': return <Compass size={24} className="text-primary" />;
      case 'Cpu': return <Cpu size={24} className="text-primary" />;
      case 'Layers': return <Layers size={24} className="text-primary" />;
      default: return <Code size={24} className="text-primary" />;
    }
  };

  return (
    <div id="services-view-container" className="flex flex-col gap-20 md:gap-28">
      
      {/* Services Header */}
      <header className="max-w-3xl flex flex-col gap-4" id="services-header">
        <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
          Crafting Value
        </h1>
        <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
          I provide comprehensive design services that align visual craft with strict digital platform constraints, creating assets that are gorgeous to browse and simple to build.
        </p>
      </header>

      {/* Services Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6" id="services-grid">
        {services.map((srv) => (
          <div
            key={srv.id}
            id={`service-card-${srv.id}`}
            className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-primary/25 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Icon Holder */}
              <div className="w-12 h-12 rounded-xl bg-primary-fixed/20 flex items-center justify-center mb-6">
                {getIcon(srv.iconName)}
              </div>
              <h3 className="font-sans text-lg md:text-xl font-bold text-on-surface mb-3 tracking-tight">
                {srv.title}
              </h3>
              <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed mb-6">
                {srv.description}
              </p>
            </div>

            {/* List of Capabilities */}
            <div className="border-t border-outline-variant/40 pt-5">
              <span className="block text-[11px] font-bold text-primary uppercase tracking-wider mb-3">
                Key Deliverables
              </span>
              <ul className="grid grid-cols-2 gap-2">
                {srv.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-container shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Testimonial Quote Section */}
      <section className="border-t border-outline-variant/40 pt-16" id="testimonials-section">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="font-sans text-xl md:text-2xl font-bold text-on-surface tracking-tight">
              Client Feedback
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant">
              What collaborators say about our unified design processes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="testimonials-grid">
            {testimonials.map((test) => (
              <div
                key={test.id}
                id={`testimonial-card-${test.id}`}
                className="bg-surface-container-low p-6 md:p-8 rounded-2xl border border-outline-variant/20 relative"
              >
                <Quote size={40} className="absolute top-6 right-6 text-primary/10 pointer-events-none" />
                <p className="font-sans text-sm italic text-on-surface leading-relaxed mb-6 relative z-10">
                  "{test.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed-dim/30 flex items-center justify-center font-sans font-bold text-primary text-sm uppercase">
                    {test.author.charAt(0)}
                  </div>
                  <div>
                    <span className="block font-sans text-xs font-semibold text-on-surface">{test.author}</span>
                    <span className="block font-sans text-[10px] text-on-surface-variant">
                      {test.role}, {test.company}
                    </span>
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
