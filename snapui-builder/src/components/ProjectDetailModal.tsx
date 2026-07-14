import { X, Calendar, User, Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div
      id="project-detail-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-inverse-surface/40 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-fade-in"
      onClick={onClose}
    >
      <div
        id="project-detail-container"
        className="relative bg-background max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden animate-slide-up flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner with Close Button */}
        <div className="relative h-48 md:h-72 w-full shrink-0">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          
          <button
            id="close-detail-modal"
            onClick={onClose}
            className="absolute top-4 right-4 bg-background/80 backdrop-blur-md text-on-surface hover:bg-primary hover:text-on-primary transition-colors p-2.5 rounded-full shadow-lg z-10 cursor-pointer"
            aria-label="Close case study"
          >
            <X size={20} />
          </button>

          <div className="absolute bottom-4 left-6 md:left-10">
            <span className="px-3 py-1 bg-primary-fixed/80 backdrop-blur-sm text-primary rounded-full font-sans text-xs font-semibold tracking-wider uppercase">
              {project.category}
            </span>
            <h2 className="font-sans text-2xl md:text-3xl font-bold text-on-surface mt-2 tracking-tight">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 md:p-10 flex flex-col gap-8">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-outline-variant pb-6" id="modal-meta-grid">
            <div className="flex items-start gap-2.5">
              <Briefcase size={18} className="text-primary mt-0.5" />
              <div>
                <span className="block text-xs text-on-surface-variant font-medium">Client</span>
                <span className="font-sans text-sm font-semibold text-on-surface">{project.client || 'N/A'}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <User size={18} className="text-primary mt-0.5" />
              <div>
                <span className="block text-xs text-on-surface-variant font-medium">Role</span>
                <span className="font-sans text-sm font-semibold text-on-surface">{project.role || 'Designer'}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Calendar size={18} className="text-primary mt-0.5" />
              <div>
                <span className="block text-xs text-on-surface-variant font-medium">Timeline</span>
                <span className="font-sans text-sm font-semibold text-on-surface">{project.period || 'N/A'}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-primary mt-0.5" />
              <div>
                <span className="block text-xs text-on-surface-variant font-medium">Category</span>
                <span className="font-sans text-sm font-semibold text-on-surface">{project.category}</span>
              </div>
            </div>
          </div>

          {/* Detailed Content */}
          <div className="flex flex-col gap-6" id="modal-detailed-content">
            {/* Overview */}
            <div>
              <h3 className="font-sans text-lg font-bold text-on-surface mb-2">Overview</h3>
              <p className="font-sans text-sm md:text-base text-on-surface-variant leading-relaxed">
                {project.detailDescription || project.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.challenge && (
                <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/30">
                  <h4 className="font-sans text-sm font-bold text-on-surface uppercase tracking-wider mb-2 text-primary">
                    The Challenge
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
              )}
              {project.solution && (
                <div className="bg-primary/5 p-5 rounded-xl border border-primary/10">
                  <h4 className="font-sans text-sm font-bold text-on-surface uppercase tracking-wider mb-2 text-primary">
                    The Solution
                  </h4>
                  <p className="font-sans text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              )}
            </div>

            {/* Impact / Key Results */}
            {project.results && project.results.length > 0 && (
              <div className="border-t border-outline-variant pt-6">
                <h3 className="font-sans text-lg font-bold text-on-surface mb-3">Key Impact & Outcomes</h3>
                <ul className="flex flex-col gap-2.5">
                  {project.results.map((result, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Footer with actions */}
        <div className="border-t border-outline-variant p-5 shrink-0 bg-surface-container-low flex justify-between items-center">
          <div className="flex gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-surface-container-lowest text-on-surface-variant border border-outline-variant/40 rounded-full font-sans text-[10px] font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            id="close-bottom-modal-btn"
            onClick={onClose}
            className="px-5 py-2 bg-primary text-on-primary font-sans text-xs font-semibold rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer"
          >
            Close Project
          </button>
        </div>
      </div>
    </div>
  );
}
