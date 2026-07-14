import { Award, Feather, HeartHandshake } from 'lucide-react';

export default function AboutView() {
  const highlights = [
    {
      icon: <Feather size={20} className="text-primary" />,
      title: 'Intentional Minimalism',
      desc: 'Subtracting non-essential clutter to amplify critical content, allowing interfaces to look breathable and load instantly.'
    },
    {
      icon: <Award size={20} className="text-primary" />,
      title: 'Obsessive Quality',
      desc: 'Grid standards, tracking rules, contrast guidelines, and component tokens executed to absolute perfection.'
    },
    {
      icon: <HeartHandshake size={20} className="text-primary" />,
      title: 'Collaborative Pipeline',
      desc: 'Bridging the design-to-development pipeline, producing assets that align perfectly with modern code structure.'
    }
  ];

  return (
    <div id="about-view-container" className="flex flex-col gap-16 md:gap-24">
      
      {/* Visual Narrative Grid Block */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start" id="about-intro-grid">
        {/* Typography Block */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-on-surface leading-tight tracking-tight">
            Designing clarity in a complex world.
          </h1>
          <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
            I am a digital product designer focused on creating calm, intentional, and highly functional interfaces. My philosophy centers around minimalism, refined typography, and precise spatial relationships. I believe that the best design goes unnoticed, serving as a transparent bridge between the user and their intent.
          </p>

          {/* Core Tags Row */}
          <div className="flex flex-wrap gap-2.5 mt-4" id="about-skill-chips">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-sans text-xs font-semibold border border-primary/20">
              Product Strategy
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-sans text-xs font-semibold border border-primary/20">
              Systems Design
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary font-sans text-xs font-semibold border border-primary/20">
              Interaction
            </span>
          </div>
        </div>

        {/* Spatial Photo Block */}
        <div className="md:col-span-5 w-full h-[360px] md:h-[420px] rounded-2xl overflow-hidden shadow-xl border border-tertiary-fixed bg-surface-container-lowest relative group">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAR2Q8K9sBQmVtpOi8t3_boaWLY4IsumY1uL5AZkPVTfQvB_maI5omFO5QIyJr4ay2TEZ8-QbYmuAR4lF0I_DwBtvI96CSb6y7mZtzuaWnjsU9fXTiIgFZ5hRoqeIMi9WW7UC7qdq0Y1iZSYdCNtmqadKu_tbbj1oZkcaTBcurMdErCjOupUQ2AOm9EaRoDJ29zUBSbAJDvhfvDTod3f3MZxQRmQN9h_ezmxXevM6mY1sJwiOM_m9O"
            alt="Minimal workspace with open laptop and ceramic mug"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Highlights / Values Statement */}
      <section className="border-t border-outline-variant/40 pt-16" id="about-values-section">
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="font-sans text-xl md:text-2xl font-bold text-on-surface tracking-tight mb-2">
              Philosophical Pillars
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant">
              The core parameters guiding how I solve design challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="about-values-grid">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="bg-surface-container-low/50 p-6 rounded-2xl border border-outline-variant/20 flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-sans text-sm md:text-base font-bold text-on-surface mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
