import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { JsonLd } from './components/Seo';
import { PageTransitions, ScrollProgress, SmoothScroll } from './fx/Engine';
import { Home } from './pages/Home';
import { Keukens } from './pages/Keukens';
import { Kasten } from './pages/Kasten';
import { Oplossingen } from './pages/Oplossingen';
import { Systemen } from './pages/Systemen';
import { Pakketten } from './pages/Pakketten';
import { Werkwijze } from './pages/Werkwijze';
import { Offerte } from './pages/Offerte';
import { Faq } from './pages/Faq';
import { Privacy, Voorwaarden } from './pages/Legal';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <PageTransitions />
      <JsonLd />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/keukens" element={<Keukens />} />
          <Route path="/kasten" element={<Kasten />} />
          <Route path="/oplossingen" element={<Oplossingen />} />
          <Route path="/systemen" element={<Systemen />} />
          <Route path="/pakketten" element={<Pakketten />} />
          <Route path="/werkwijze" element={<Werkwijze />} />
          <Route path="/offerte" element={<Offerte />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/algemene-voorwaarden" element={<Voorwaarden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
