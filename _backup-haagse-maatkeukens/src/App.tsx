import { Suspense, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Pages, preloadAllRoutes } from './routes';

export function App() {
  useEffect(preloadAllRoutes, []);
  return (
    // Layout owns the global effects (smooth scroll, transitions, progress bar, JSON-LD).
    <Layout>
        {/* Fallback keeps the footer below the fold while a chunk loads. */}
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/keukens" element={<Pages.Keukens />} />
            <Route path="/kasten" element={<Pages.Kasten />} />
            <Route path="/oplossingen" element={<Pages.Oplossingen />} />
            <Route path="/systemen" element={<Pages.Systemen />} />
            <Route path="/pakketten" element={<Pages.Pakketten />} />
            <Route path="/werkwijze" element={<Pages.Werkwijze />} />
            <Route path="/offerte" element={<Pages.Offerte />} />
            <Route path="/faq" element={<Pages.Faq />} />
            <Route path="/privacy" element={<Pages.Privacy />} />
            <Route path="/algemene-voorwaarden" element={<Pages.Voorwaarden />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
    </Layout>
  );
}
