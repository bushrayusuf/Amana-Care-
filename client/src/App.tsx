import { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Layout } from './components/Layout.js';
import { useLanguage } from './i18n/useLanguage.js';

const HomePage = lazy(() =>
  import('./pages/HomePage.js').then((m) => ({ default: m.HomePage })),
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.js').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.js').then((m) => ({ default: m.ContactPage })),
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage.js').then((m) => ({ default: m.NotFoundPage })),
);

function RouteLoadingFallback() {
  const { t } = useLanguage();
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-cream px-4 pt-24 text-plum">
      <p className="text-sm font-semibold text-plum-muted">{t.common.loadingRoute}</p>
    </div>
  );
}

export function App() {
  const { pathname } = useLocation();
  const hasDarkHero = pathname === '/' || pathname === '/about' || pathname === '/contact';

  return (
    <Layout hasDarkHero={hasDarkHero}>
      <Suspense fallback={<RouteLoadingFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default App;
