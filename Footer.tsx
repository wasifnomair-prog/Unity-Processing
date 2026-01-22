import React from 'react';
import { Linkedin, Twitter, Instagram, Youtube } from 'lucide-react';
import { Logo } from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Column 1: Brand Info */}
          <div className="col-span-1 lg:col-span-1">
             <div className="flex items-center gap-3 mb-6">
                <Logo className="w-16 h-16" />
                <span className="text-xl font-heading font-bold tracking-tight text-white leading-tight">
                    Unity<br /><span className="text-brand-orange">Processing</span>
                </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Leading textile manufacturing and home textile production since 1995. Excellence in every thread.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-brand-orange transition-colors group">
                  <Icon size={18} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Our Team', 'Careers', 'Sustainability'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Products</h4>
            <ul className="space-y-4">
              {['Bed Linen', 'Kitchen Linen', 'Towels', 'Custom Orders'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

           {/* Column 4: Services */}
           <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="space-y-4">
              {['Dyeing & Finishing', 'Precision Cutting', 'Quality Testing', 'Warehousing'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>

           {/* Column 5: Legal */}
           <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Legal</h4>
            <ul className="space-y-4">
              {['Privacy Policy', 'Terms of Service', 'Certifications', 'Compliance'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Unity Processing. All rights reserved.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-gray-500 text-sm font-medium">
            <span>ISO 9001:2015 Certified</span>
            <span className="hidden sm:inline w-1.5 h-1.5 bg-brand-orange rounded-full"></span>
            <span>OEKO-TEX Standard 100</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;