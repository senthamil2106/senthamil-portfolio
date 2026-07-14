import { Briefcase, Building2, Calendar, MapPin } from 'lucide-react';
import { experienceTimeline } from '../data';

export default function ExperienceView() {
  return (
    <div id="experience-view-container" className="flex flex-col gap-12 md:gap-16">
      
      {/* Experience Header */}
      <div className="flex items-center gap-4 border-b border-outline-variant/30 pb-6" id="experience-header">
        <span className="p-3 bg-primary/15 text-primary rounded-xl">
          <Briefcase size={28} />
        </span>
        <div>
          <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight">
            Experience
          </h1>
          <p className="font-sans text-xs md:text-sm text-on-surface-variant mt-1">
            A history of enterprise collaborations and design leadership.
          </p>
        </div>
      </div>

      {/* Experience Timeline Grid */}
      <section className="relative flex flex-col gap-12 pl-6 md:pl-0" id="experience-timeline">
        {/* Timeline vertical path (decorative line for desktop hidden, mobile absolute left) */}
        <div className="absolute left-3 top-2 bottom-0 w-0.5 bg-[#dfdfe7] md:hidden" />

        {/* Timeline items loops */}
        <div className="flex flex-col gap-10">
          {experienceTimeline.map((item) => (
            <div
              key={item.id}
              id={`experience-item-${item.id}`}
              className="flex flex-col md:flex-row gap-6 md:gap-16 group relative"
            >
              
              {/* Left Column: Metadata (Period and Location) */}
              <div className="md:w-48 shrink-0 flex flex-col gap-1.5 relative z-10 md:text-right">
                
                {/* Timeline node/dot indicator for mobile absolute */}
                <div
                  className={`absolute -left-[29px] top-1.5 w-3.5 h-3.5 rounded-full border-2 bg-background ring-4 ring-background md:hidden transition-colors duration-300 ${
                    item.isCurrent
                      ? 'bg-primary border-primary ring-primary/20'
                      : 'bg-[#dfdfe7] border-[#dfdfe7] group-hover:bg-primary group-hover:border-primary'
                  }`}
                />

                <span
                  className={`font-sans text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${
                    item.isCurrent ? 'text-primary' : 'text-tertiary group-hover:text-primary'
                  }`}
                >
                  {item.period}
                </span>
                
                <span className="font-sans text-xs font-semibold text-on-surface-variant flex items-center gap-1.5 md:justify-end">
                  <MapPin size={12} className="text-secondary shrink-0" />
                  <span>{item.location}</span>
                </span>
              </div>

              {/* Right Column: Premium Experience Content Card */}
              <div className="flex-1 bg-surface-container-lowest border border-tertiary-fixed rounded-2xl p-6 md:p-8 shadow-sm transition-all duration-300 transform group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-primary/20">
                <h3 className="font-sans text-lg md:text-xl font-bold text-on-surface mb-2">
                  {item.role}
                </h3>
                
                {/* Company Name */}
                <h4 className="font-sans text-xs md:text-sm font-semibold text-secondary mb-4 flex items-center gap-2">
                  <Building2 size={14} className="text-primary/70 shrink-0" />
                  <span>{item.company}</span>
                </h4>

                <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                  {item.details}
                </p>
              </div>

            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
