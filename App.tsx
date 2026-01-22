import React from 'react';
import Navigation from './Navigation';
import Hero from './Hero';
import About from './About';
import Capabilities from './Capabilities';
import Products from './Products';
import Operations from './Operations';
import Contact from './Contact';
import Footer from './Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-navy">
      <Navigation />
      <main className="flex-grow">
        <Hero />
        <About />
        <Capabilities />
        <Products />
        <Operations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;