import React, { useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Ticker from './components/Ticker';
import Hero from './components/Hero';
import BirthForm from './components/BirthForm';
import Features from './components/Features';
import Instruments from './components/Instruments';
import Receipts from './components/Receipts';
import Testimonials from './components/Testimonials';
import Steps from './components/Steps';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { initSmoothScroll } from './utils/smoothScroll';

const SectionDivider = () => (
  <div className="w-full bg-background px-8 md:px-16">
    <div className="max-w-[1200px] mx-auto border-t-[1.5px] border-[#d6d0c4]"></div>
  </div>
);

function App() {
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <div className="app-container">
      <ScrollProgress />
      <Navbar />
      <Ticker />
      <Hero />
      <SectionDivider />
      <BirthForm />
      <SectionDivider />
      <Features />
      <SectionDivider />
      <Instruments />
      <SectionDivider />
      <Receipts />
      <SectionDivider />
      <Testimonials />
      <SectionDivider />
      <Steps />
      <SectionDivider />
      <FAQ />
      <SectionDivider />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
