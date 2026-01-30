
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-lbbPrimary text-white/50 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="text-2xl font-semibold text-white mb-6">LBB</div>
            <p className="max-w-xs text-sm leading-relaxed">
              The professional decision-making system for the hospitality industry. Dedicated to performance, margin security, and operational clarity.
            </p>
          </div>
          <div>
            <h4 className="text-white text-[10px] uppercase tracking-widest font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing Simulator</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Inventory Tool</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-[10px] uppercase tracking-widest font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Professional Training</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Expert</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal Mentions</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest">
          <p>© 2024 LBB - Built for CHR Excellence.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
