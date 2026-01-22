import React from 'react';
import { STATS } from './constants';

const Hero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen min-h-[700px] flex flex-col justify-center overflow-hidden" id="home">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://img.freepik.com/free-photo/close-up-image-lot-coils-with-threads-sewing-workshop_613910-19021.jpg"
          alt="Modern Industrial Textile Factory with Rows of Machinery"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex-grow flex flex-col justify-center">
        <div className="max-w-4xl">
          <div className="inline-block px-3 py-1 mb-6 border border-brand-orange/50 rounded-full bg-brand-orange/10 backdrop-blur-sm">
            <span className="text-brand-orange text-xs md:text-sm font-bold tracking-widest uppercase">
              Premium Textile Manufacturing
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white leading-tight mb-6">
            Excellence in <br />
            <span className="text-brand-orange">Every Thread</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-light drop-shadow-md">
            We engineer high-performance textiles for the world’s most demanding industries. Precision, quality, and innovation woven into every meter.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => scrollToSection('products')}
              className="bg-brand-orange text-white px-8 py-4 rounded font-bold text-lg hover:bg-orange-600 transition-all hover:scale-105 shadow-lg shadow-orange-500/30"
            >
              Explore Our Range
            </button>
            <button 
              onClick={() => scrollToSection('processes')}
              className="px-8 py-4 rounded font-bold text-lg text-white border-2 border-white/30 hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              View Capabilities
            </button>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-20 bg-brand-navy/95 border-t border-white/10 backdrop-blur-md">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border-x border-white/10">
            {STATS.map((stat) => (
              <div key={stat.id} className="py-8 px-4 text-center md:text-left hover:bg-white/5 transition-colors">
                <p className="text-3xl md:text-4xl font-heading font-bold text-brand-orange mb-1">
                  {stat.value}
                </p>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;