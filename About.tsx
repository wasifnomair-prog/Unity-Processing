import React from 'react';
import { ShieldCheck, Zap, TrendingUp, Download } from 'lucide-react';

const About: React.FC = () => {
  const handleDownloadProfile = () => {
    // For demo purposes, we'll scroll to contact, but this would typically trigger a PDF download
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-24 bg-white scroll-mt-20 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Image (Mobile: Top, Desktop: Left) */}
          <div className="relative order-1 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src="https://i.postimg.cc/NjSKWy9G/images.jpg" 
                alt="Unity Processing Manufacturing Facility" 
                className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Est. Badge */}
              <div className="absolute bottom-0 right-0 bg-brand-navy text-white p-6 rounded-tl-3xl z-20">
                <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Est.</p>
                <p className="text-4xl font-heading font-bold text-brand-orange">1995</p>
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -z-10 top-10 -left-10 w-full h-full border-2 border-gray-100 rounded-2xl"></div>
          </div>

          {/* Right Column: Content */}
          <div className="order-2 lg:order-2">
            <div className="inline-block py-1 px-3 rounded-full bg-orange-50 text-brand-orange font-bold text-xs tracking-wider uppercase mb-6 border border-orange-100">
              Who We Are
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-brand-navy mb-6 leading-tight">
              A Legacy of <br /><span className="text-brand-orange">Textile Mastery</span>
            </h2>
            
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              For over three decades, Unity Processing has stood at the forefront of industrial textile manufacturing. We are not just a manufacturer; we are a strategic partner in the global supply chain, bridging the gap between raw fiber and finished luxury.
            </p>
            
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Our vertically integrated facility in Karachi combines heritage craftsmanship with cutting-edge European technology, allowing us to deliver premium bed linen, towels, and processed fabrics to the world's most demanding markets.
            </p>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-brand-navy mb-1">
                  <ShieldCheck size={24} strokeWidth={1.5} />
                </div>
                <h4 className="font-bold text-brand-navy">Integrity</h4>
                <p className="text-xs text-gray-500 leading-relaxed">Committed to ethical sourcing, fair labor practices, and transparency.</p>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-brand-navy mb-1">
                  <Zap size={24} strokeWidth={1.5} />
                </div>
                <h4 className="font-bold text-brand-navy">Innovation</h4>
                <p className="text-xs text-gray-500 leading-relaxed">Utilizing the latest European dyeing and finishing machinery.</p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-brand-navy mb-1">
                  <TrendingUp size={24} strokeWidth={1.5} />
                </div>
                <h4 className="font-bold text-brand-navy">Scale</h4>
                <p className="text-xs text-gray-500 leading-relaxed">Capable of handling massive B2B orders with millimeter precision.</p>
              </div>
            </div>

            <button 
              onClick={handleDownloadProfile}
              className="group flex items-center gap-3 px-8 py-3.5 rounded font-bold text-brand-navy border-2 border-brand-navy/10 hover:border-brand-navy hover:bg-brand-navy/5 transition-all"
            >
              <Download size={20} className="group-hover:-translate-y-1 transition-transform" />
              Download Corporate Profile
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;