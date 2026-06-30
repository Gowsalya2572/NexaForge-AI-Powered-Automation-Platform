import React, { Suspense } from 'react';
import BentoFeatures from './components/BentoFeatures';
import CTA from './components/CTA';
import DashboardPreview from './components/DashboardPreview';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import TrustedCompanies from './components/TrustedCompanies';
import { ResizeProvider } from './hooks/useResizeContext';
import WorkflowBuilder from './components/WorkflowBuilder';

const App = () => (
  <ResizeProvider>
    <Suspense fallback={<Loader />}>
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <WorkflowBuilder />
        <BentoFeatures />
        <DashboardPreview />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </Suspense>
  </ResizeProvider>
);

export default App;
