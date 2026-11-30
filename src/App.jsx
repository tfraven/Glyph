import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectDialog } from './components/ProjectDialog';
import { useColorScheme } from './hooks/useColorScheme';
import { useSpaRouter } from './hooks/useSpaRouter';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { TermsPage } from './pages/TermsPage';

export function App() {
  const { path, navigate } = useSpaRouter();
  const { resolvedScheme, isSystemDefault, toggleScheme } = useColorScheme();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="app-shell">
      <Header
        currentPath={path}
        navigate={navigate}
        resolvedScheme={resolvedScheme}
        isSystemDefault={isSystemDefault}
        onToggleScheme={toggleScheme}
      />

      <main className="site-main">
        {path === '/' && <HomePage navigate={navigate} onSelectProject={setSelectedProject} />}
        {path === '/projects' && <ProjectsPage onSelectProject={setSelectedProject} />}
        {path === '/contact' && <ContactPage />}
        {path === '/privacy' && <PrivacyPage navigate={navigate} />}
        {path === '/terms' && <TermsPage navigate={navigate} />}
      </main>

      <Footer navigate={navigate} />

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
