import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router'

import LanguageLayout from './layouts/LanguageLayout'

import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Blog from './pages/Blog'
import ArticleDetails from './pages/ArticleDetails'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

import {
  DEFAULT_LANGUAGE,
  getLocalizedPath,
} from './routing/languages'

import { getPreferredLanguage } from './routing/languagePreference'

function LegacyRedirect() {
  const { pathname, search, hash } = useLocation()

  const language = pathname === '/'
    ? getPreferredLanguage()
    : DEFAULT_LANGUAGE

  return (
    <Navigate
      to={`${getLocalizedPath(language, pathname)}${search}${hash}`}
      replace
    />
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LegacyRedirect />} />
      <Route path="/about" element={<LegacyRedirect />} />
      <Route path="/experience" element={<LegacyRedirect />} />
      <Route path="/projects" element={<LegacyRedirect />} />
      <Route path="/projects/:slug" element={<LegacyRedirect />} />
      <Route path="/blog" element={<LegacyRedirect />} />
      <Route path="/blog/:slug" element={<LegacyRedirect />} />
      <Route path="/contact" element={<LegacyRedirect />} />

      <Route path="/:lang" element={<LanguageLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetails />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<ArticleDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
