import { useState } from 'react';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import ProjectDetailModal from './components/ProjectDetailModal';
import HomeView from './components/HomeView';
import ProjectsView from './components/ProjectsView';
import ServicesView from './components/ServicesView';
import AboutView from './components/AboutView';
import ExperienceView from './components/ExperienceView';
import ContactView from './components/ContactView';
import { Project } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Render correct view dynamically based on navigation state
  const renderActiveView = () => {
    switch (activeSection) {
      case 'home':
        return (
          <HomeView
            setActiveSection={setActiveSection}
            onSelectProject={setSelectedProject}
          />
        );
      case 'projects':
        return <ProjectsView onSelectProject={setSelectedProject} />;
      case 'services':
        return <ServicesView />;
      case 'about':
        return <AboutView />;
      case 'experience':
        return <ExperienceView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView
            setActiveSection={setActiveSection}
            onSelectProject={setSelectedProject}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col selection:bg-primary-fixed-dim selection:text-on-primary-fixed">
      {/* 1. Header Navigation Bar */}
      <NavBar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 2. Main content rendering body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 md:px-16 pt-28 pb-20 animate-fade-in">
        {renderActiveView()}
      </main>

      {/* 3. Global Footer Component */}
      <Footer setActiveSection={setActiveSection} />

      {/* 4. Fullscreen Case Study Overlay */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

