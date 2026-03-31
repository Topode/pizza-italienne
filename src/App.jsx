import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Menu from './components/Menu';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-background min-h-screen selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Menu />
      <Footer />
    </div>
  );
}

export default App;
