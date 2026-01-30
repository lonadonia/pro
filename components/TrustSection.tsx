
import React from 'react';

const TrustSection: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-lbbPrimary/10 pt-16 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-md">
            <h3 className="text-2xl font-semibold text-lbbPrimary mb-4 italic">“LBB isn't just another platform; it's the professional backbone of our beverage program.”</h3>
            <p className="text-lbbSlate text-sm uppercase tracking-widest">— General Manager, Le Cercle Hotel</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40 grayscale">
            <div className="text-xl font-bold tracking-tighter text-lbbPrimary">MAISON H.</div>
            <div className="text-xl font-bold tracking-tighter text-lbbPrimary">GRANDE TABLE</div>
            <div className="text-xl font-bold tracking-tighter text-lbbPrimary">RESERVE B.</div>
            <div className="text-xl font-bold tracking-tighter text-lbbPrimary">PALACE W.</div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <div className="bg-lbbPrimary/5 py-16 px-6 rounded-sm">
            <h2 className="text-4xl font-semibold text-lbbPrimary mb-8">Ready to evolve your operations?</h2>
            <button className="bg-lbbCoral text-white px-12 py-5 text-xl font-semibold hover:bg-opacity-90 transition-all shadow-lg">
              Start Using the Tool
            </button>
            <p className="mt-6 text-lbbSlate text-sm">Join 200+ CHR establishments working with peace of mind.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
