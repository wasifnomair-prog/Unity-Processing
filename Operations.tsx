import React from 'react';
import { Warehouse, Globe, Container, Package, Thermometer, BarChart3, Ship } from 'lucide-react';

const Operations: React.FC = () => {
  return (
    <section id="operations" className="py-24 bg-brand-navy text-white overflow-hidden relative scroll-mt-20">
       {/* Background Accent */}
       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

       <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             
             {/* Left Column: Content */}
             <div>
                {/* Badge */}
                <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 border border-white/10 text-brand-orange font-bold text-xs tracking-wider uppercase mb-8 backdrop-blur-sm">
                   <Warehouse size={14} />
                   Fabric Warehouse
                </div>
                
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6 leading-tight">
                   Global Export <br /><span className="text-brand-orange">Ready</span>
                </h2>
                
                <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl">
                   Our 500,000 square foot climate-controlled facility ensures that every meter of fabric is stored in optimal conditions. Backed by advanced inventory management systems, we deliver precision and speed in global logistics.
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-12">
                   {[
                      "Climate-controlled storage facilities",
                      "Real-time inventory tracking system",
                      "Strategic port proximity for faster shipping",
                      "Custom packaging and labeling services"
                   ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-brand-orange shadow-[0_0_10px_rgba(255,122,33,0.5)]"></div>
                         <span className="text-gray-300 font-medium">{item}</span>
                      </li>
                   ))}
                </ul>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                   {/* Card 1 */}
                   <div className="p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                      <Warehouse className="text-brand-orange mb-3 opacity-80 group-hover:opacity-100 transition-opacity" size={28} />
                      <div className="text-2xl font-bold mb-1">500K+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Sq. Ft. Storage</div>
                   </div>
                   {/* Card 2 */}
                   <div className="p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                      <Globe className="text-brand-orange mb-3 opacity-80 group-hover:opacity-100 transition-opacity" size={28} />
                      <div className="text-2xl font-bold mb-1">40+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Export Countries</div>
                   </div>
                   {/* Card 3 */}
                   <div className="p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group">
                      <Container className="text-brand-orange mb-3 opacity-80 group-hover:opacity-100 transition-opacity" size={28} />
                      <div className="text-2xl font-bold mb-1">1000+</div>
                      <div className="text-xs text-gray-400 uppercase tracking-wide font-semibold">Containers/Year</div>
                   </div>
                </div>
             </div>

             {/* Right Column: Visual */}
             <div className="relative mt-8 lg:mt-0">
                {/* Main Image */}
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative z-10 group">
                   <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                   <img 
                     src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop" 
                     alt="Modern Industrial Fabric Warehouse" 
                     className="w-full h-full object-cover min-h-[500px] transform group-hover:scale-105 transition-transform duration-700"
                   />
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-brand-orange/30 rounded-tr-3xl z-0"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-brand-orange/30 rounded-bl-3xl z-0"></div>

                {/* Floating Overlay Card */}
                <div className="absolute -bottom-6 -right-2 md:-right-8 bg-white text-brand-navy p-6 rounded-xl shadow-xl shadow-black/20 border-l-4 border-brand-orange max-w-xs z-20 animate-fade-in-up">
                   <div className="flex items-start gap-4">
                      <div className="bg-brand-navy/5 p-3 rounded-full text-brand-navy">
                         <Globe size={24} />
                      </div>
                      <div>
                         <h4 className="font-bold text-lg mb-1 font-heading">Worldwide Shipping</h4>
                         <p className="text-sm text-gray-500 leading-snug">
                            Direct shipping to 40+ countries with competitive freight rates.
                         </p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>
  );
};

export default Operations;