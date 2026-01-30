
import React from 'react';

const SolutionSection: React.FC = () => {
  return (
    <section id="solution" className="py-32 bg-lbbPrimary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative order-2 lg:order-1">
          <img 
            src="https://picsum.photos/seed/lbb-service/1200/1000" 
            alt="Professional service at work" 
            className="rounded shadow-2xl grayscale opacity-80 mix-blend-luminosity"
          />
          <div className="absolute -top-10 -right-10 bg-lbbCoral p-8 shadow-xl hidden md:block">
            <div className="text-4xl font-semibold mb-2">94%</div>
            <div className="text-[10px] uppercase tracking-widest font-bold">Decision Security Index</div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-lbbCoral text-[10px] uppercase tracking-[0.3em] font-bold mb-6 block">
            A New Standard of Work
          </span>
          <h2 className="text-4xl md:text-5xl font-semibold mb-8 leading-tight">
            Not a wine brand. <br/> A professional method.
          </h2>
          <p className="text-lg text-white/70 leading-relaxed mb-12">
            LBB replaces intuition with data-driven decision making. Our platform acts as your assistant, guiding your purchases based on real operational KPIs rather than marketing trends.
          </p>
          
          <ul className="space-y-8">
            <li className="flex gap-6">
              <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lbbCoral font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold text-xl mb-2">Guided Architecture</h4>
                <p className="text-white/60 text-sm">Build a wine list that makes commercial sense, balancing variety, price-points and regionality automatically.</p>
              </div>
            </li>
            <li className="flex gap-6">
              <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lbbCoral font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold text-xl mb-2">Margin Guard</h4>
                <p className="text-white/60 text-sm">Real-time simulation of your glass and bottle pricing to ensure every item contributes to your bottom line.</p>
              </div>
            </li>
            <li className="flex gap-6">
              <div className="flex-shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-lbbCoral font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold text-xl mb-2">Operational Peace</h4>
                <p className="text-white/60 text-sm">Centralized purchasing, rotation tracking, and automatic replenishment alerts to free up your mental bandwidth.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
