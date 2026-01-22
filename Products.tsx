import React, { useState } from 'react';
import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { PRODUCT_TABS, PRODUCTS } from './constants';
import { TabId } from './types';

const Products: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('bed-linen');
  const product = PRODUCTS[activeTab];

  const handleContactClick = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="products" className="py-24 bg-gray-50 scroll-mt-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-heading font-bold text-brand-navy mb-2">
            Product Range
          </h2>
          <div className="h-1 w-20 bg-brand-orange"></div>
        </div>

        {/* Tab Navigation - Scrollable on mobile, wrapping on desktop if needed */}
        <div className="mb-12 border-b border-gray-200">
          <div className="flex overflow-x-auto md:flex-wrap gap-2 md:gap-4 pb-0 hide-scrollbar">
            {PRODUCT_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 px-4 whitespace-nowrap text-lg font-medium transition-all relative flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'text-brand-orange'
                    : 'text-gray-400 hover:text-brand-navy'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-orange"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Display Content */}
        <div className="bg-white rounded-2xl p-6 md:p-12 shadow-xl animate-fade-in transition-opacity duration-300 min-h-[500px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left: Image */}
            <div className="relative group rounded-xl overflow-hidden shadow-md h-full min-h-[300px] lg:min-h-[400px]">
              <img
                key={product.imageUrl} // Key change forces animation on image switch
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 animate-fade-in"
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded text-brand-navy font-bold text-sm shadow-sm uppercase tracking-wide z-10">
                {product.category}
              </div>
            </div>

            {/* Right: Details */}
            <div key={product.id} className="animate-fade-in">
              <h3 className="text-3xl font-heading font-bold text-brand-navy mb-4">
                {product.title}
              </h3>
              <p className="text-gray-500 mb-6 leading-relaxed">
                {product.description}
              </p>

              <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-2">Materials</h4>
                <p className="text-brand-orange font-medium text-lg">{product.materials}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {product.rangeTags.map((tag) => (
                  <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm font-medium border border-gray-200">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Specs List */}
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 mb-8">
                <h4 className="text-sm font-bold text-brand-navy uppercase tracking-wide mb-4">
                  Key Specifications
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.specs.map((spec) => (
                    <li key={spec.id} className="flex items-start gap-2">
                      <CheckCircle2 size={18} className="text-brand-orange mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{spec.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleContactClick}
                  className="flex items-center justify-center gap-2 bg-brand-orange text-white px-8 py-3.5 rounded font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
                >
                  <FileText size={18} />
                  Request Catalog
                </button>
                <button 
                  onClick={handleContactClick}
                  className="flex items-center justify-center gap-2 text-brand-navy px-8 py-3.5 rounded font-bold border-2 border-brand-navy/10 hover:border-brand-navy hover:bg-brand-navy/5 transition-all"
                >
                  Product Details
                  <ChevronRight size={18} />
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;