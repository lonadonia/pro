
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-16 pb-24 md:pt-32 md:pb-40 overflow-hidden bg-lbbLinen">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="z-10">
          <span className="inline-block py-1 px-3 mb-6 border border-lbbPrimary text-[10px] uppercase tracking-[0.2em] font-semibold text-lbbPrimary">
            Exclusive Hospitality Tool
          </span>
          <h1 className="text-5xl md:text-7xl font-semibold text-lbbPrimary leading-[1.1] mb-8">
            Professionalize your wine selection. <br/>
            Secure your margins.
          </h1>
          <p className="text-xl md:text-2xl text-lbbSlate leading-relaxed mb-10 max-w-lg">
            LBB is the decision-making cockpit for CHR professionals. A structured system to optimize your wine list and simplify your daily operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-lbbCoral text-white px-10 py-5 text-lg font-semibold hover:bg-opacity-90 transition-all shadow-md">
              Discover the Tool
            </button>
            <button className="border border-lbbPrimary text-lbbPrimary px-10 py-5 text-lg font-semibold hover:bg-lbbPrimary hover:text-white transition-all">
              See How It Works
            </button>
          </div>
        </div>
        
        <div className="relative md:h-[600px]">
          <div className="absolute top-0 right-0 w-full h-full bg-lbbPrimary/5 rounded-sm p-8 flex items-center justify-center">
            {/* Visual representation of a SaaS interface component */}
            <div className="bg-white shadow-2xl rounded-lg w-full max-w-md overflow-hidden border border-lbbPrimary/10">
              <div className="bg-lbbPrimary p-4 flex justify-between items-center">
                <div className="w-12 h-2 bg-white/20 rounded-full"></div>
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                  <div className="w-2 h-2 bg-white/40 rounded-full"></div>
                </div>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="text-[10px] uppercase text-lbbSlate/60 font-bold tracking-widest">Global Margin Health</div>
                  <div className="flex items-end justify-between">
                    <div className="text-3xl font-semibold text-lbbPrimary">74.2%</div>
                    <div className="text-green-600 text-xs font-bold font-sans">+2.4% vs LY</div>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="w-[74%] h-full bg-lbbCoral"></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-gray-100 rounded bg-gray-50/50">
                    <div className="text-[10px] uppercase text-lbbSlate/60 font-bold tracking-widest">Rotation</div>
                    <div className="text-xl font-semibold text-lbbPrimary">2.4x / Mo</div>
                  </div>
                  <div className="p-4 border border-gray-100 rounded bg-gray-50/50">
                    <div className="text-[10px] uppercase text-lbbSlate/60 font-bold tracking-widest">Stock Risk</div>
                    <div className="text-xl font-semibold text-lbbWine">Low</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="text-xs text-lbbSlate/80 italic mb-4 text-center">
                    System suggestion: Add a Loire Valley White to balance mid-range pricing.
                  </div>
                  <button className="w-full bg-lbbPrimary text-white py-3 text-xs uppercase tracking-widest font-bold">
                    View Guided Selection
                  </button>
                </div>
              </div>
            </div>
            
            {/* Decorative background accent */}
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-lbbWine/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
