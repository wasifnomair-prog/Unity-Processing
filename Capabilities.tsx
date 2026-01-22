import React from 'react';
import { CAPABILITIES } from './constants';
import { ArrowRight } from 'lucide-react';

const Capabilities: React.FC = () => {
  const handleLearnMore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="processes" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block py-1 px-3 rounded-full bg-orange-50 text-brand-orange font-bold text-xs tracking-wider uppercase mb-4 border border-orange-100">
            Our Capabilities
          </span>
          <h2 className="text-4xl font-heading font-bold text-brand-navy mb-4">
            Industrial-Grade Processes
          </h2>
          <p className="text-gray-500 text-lg">
            From raw fiber to finished product, we maintain total quality control through our vertically integrated manufacturing facility.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.id}
              className="group relative bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-brand-navy/10 transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image Area */}
              <div className="h-64 overflow-hidden relative">
                <img
                  src={cap.imageUrl}
                  alt={cap.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors"></div>
                
                {/* Floating Icon */}
                <div className="absolute bottom-4 right-4 bg-brand-orange text-white p-3 rounded-lg shadow-lg">
                  <cap.Icon size={24} strokeWidth={2} />
                </div>
              </div>

              {/* Text Area */}
              <div className="p-8">
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-3 group-hover:text-brand-orange transition-colors">
                  {cap.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {cap.description}
                </p>
                
                <a 
                  href="#contact" 
                  onClick={handleLearnMore}
                  className="inline-flex items-center text-brand-navy font-semibold text-sm hover:text-brand-orange transition-colors group/link cursor-pointer"
                >
                  Learn more 
                  <ArrowRight size={16} className="ml-2 transform group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;