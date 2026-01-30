
import React from 'react';

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      kpi: "30h+",
      label: "Time Saved / Month",
      sub: "Reclaim time spent on logistics and back-office management."
    },
    {
      kpi: "15%",
      label: "Margin Growth",
      sub: "Optimized pricing models ensure you capture full value on every pour."
    },
    {
      kpi: "Zero",
      label: "Dead Stock",
      sub: "Our system identifies slow-movers before they become a liability."
    }
  ];

  return (
    <section id="results" className="py-24 bg-lbbLinen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl font-semibold text-lbbPrimary mb-4">Results driven by design.</h2>
          <p className="text-lbbSlate text-lg">We measure success by your operational efficiency and financial stability.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-white p-12 border border-lbbPrimary/5 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-5xl font-semibold text-lbbPrimary mb-4">{benefit.kpi}</div>
              <div className="text-xs uppercase tracking-widest font-bold text-lbbCoral mb-6">{benefit.label}</div>
              <p className="text-lbbSlate leading-relaxed">
                {benefit.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
