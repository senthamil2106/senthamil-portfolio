import { useState } from 'react';
import { projects } from '../data';
import { Project } from '../types';

interface ProjectsViewProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsView({ onSelectProject }: ProjectsViewProps) {
  const [filter, setFilter] = useState<string>('All');

  // Dynamically extract categories
  const categories = ['All', 'Web Application', 'Mobile App', 'Branding', 'Generative Art'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter || p.tags.includes(filter));

  return (
    <div id="projects-view-container" className="flex flex-col gap-12 md:gap-16">
      
      {/* Editorial Header */}
      <header className="max-w-3xl flex flex-col gap-4" id="projects-header">
        <h1 className="font-sans text-3xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">
          Selected Works
        </h1>
        <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
          A collection of recent digital products, focusing on high-end interaction and structural clarity.
        </p>
      </header>

      {/* Dynamic Filter Pill Options */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none" id="projects-filter-bar">
        {categories.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              id={`filter-pill-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer border ${
                isActive
                  ? 'bg-primary text-on-primary border-primary shadow-sm'
                  : 'bg-surface-container-low text-on-surface-variant border-outline-variant/30 hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Bento-style Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6" id="projects-bento-grid">
        {filteredProjects.map((project) => {
          // Check span configuration
          const spanClass = project.span === 'large' ? 'lg:col-span-8' : 'lg:col-span-4';
          const imageHeight = project.span === 'large' ? 'h-72 md:h-96' : 'h-64 md:h-96';
          
          return (
            <article
              key={project.id}
              id={`project-card-${project.id}`}
              onClick={() => onSelectProject(project)}
              className={`project-card bg-surface-container-lowest ${spanClass} flex flex-col cursor-pointer border border-tertiary-fixed rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500`}
            >
              {/* Image Container */}
              <div className={`${imageHeight} w-full overflow-hidden relative bg-secondary-container`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text Description Block */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                <div>
                  {/* Tags Pill Row */}
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-[#9381ff1a] text-primary rounded-full font-sans text-[10px] font-semibold tracking-wider uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-sans text-xl md:text-2xl font-bold text-on-surface mb-2 tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
