import { Navigate, Outlet, Route, Routes, useParams } from 'react-router-dom';

import { I18nProvider, LANGS } from './lib/i18n.jsx';
import Layout from './components/Layout.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Resume from './pages/Resume.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Admin from './pages/Admin.jsx';

function rememberedLang() {
  try {
    const stored = localStorage.getItem('er-lang');
    if (LANGS.includes(stored)) return stored;
  } catch {
    /* storage may be blocked */
  }
  return 'fa';
}

function RootRedirect() {
  return <Navigate to={`/${rememberedLang()}`} replace />;
}

function LocaleGate() {
  const { lang } = useParams();
  if (!LANGS.includes(lang)) return <Navigate to="/fa" replace />;
  return (
    <I18nProvider>
      <Outlet />
    </I18nProvider>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path="/:lang" element={<LocaleGate />}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectDetail />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/fa" replace />} />
    </Routes>
  );
}
