import { useRouter } from './hooks/useRouter';
import { HabittoCaseStudy } from './pages/HabittoCaseStudy';
import { PlugvanCaseStudy } from './pages/PlugvanCaseStudy';
import { BookShelfCaseStudy } from './pages/BookShelfCaseStudy';
import { NotFoundPage } from './pages/NotFoundPage';

function App() {
  const { currentPath, navigate } = useRouter();

  // Canonical route resolution
  if (currentPath === '/projects/habitto') {
    return <HabittoCaseStudy onNavigate={navigate} />;
  }

  if (currentPath === '/projects/plugvan') {
    return <PlugvanCaseStudy onNavigate={navigate} />;
  }

  if (currentPath === '/projects/bookshelf') {
    return <BookShelfCaseStudy onNavigate={navigate} />;
  }

  // The homepage is the static Tegan page (tegan/index.html), so leave the SPA with a full load.
  if (currentPath === '/') {
    window.location.replace('/');
    return null;
  }

  // Unrecognized route fallback
  return <NotFoundPage onNavigate={navigate} />;
}

export default App;
