
import React from 'react';

const ProblemSection: React.FC = () => {
  const problems = [
    {
      title: "Selection Overload",
      description: "Too many choices leads to choice paralysis and inconsistent wine list architecture."
    },
    {
      title: "Margin Pressure",
      description: "Unstructured purchasing decisions often result in unprotected margins and lost revenue."
    },
    {
      title: "Mental Fatigue",
      description: "Hospitality managers spend 20% of their time on logistics that should be automated."
    },
    {
      title: "Stock Friction",
      description: "Poor rotation locks capital into bottles that don't move, stressing your cash flow."
    }
  ];

  return (
    <section id="method" className="py-24 bg-white border-y border-lbbPrimary/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl font-semibold text-lbbPrimary mb-6">The burden of unstructured decisions.</h2>
          <p className="text-xl text-lbbSlate leading-relaxed">
            Running a CHR business is about operations, not just intuition. Most managers work without a system, leading to unnecessary risk and operational friction.
          </p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-12">
          {problems.map((problem, idx) => (
            <div key={idx} className="group">
              <div className="w-12 h-12 flex items-center justify-center border-b-2 border-lbbWine mb-6 text-2xl font-semibold text-lbbPrimary">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-semibold text-lbbPrimary mb-4">{problem.title}</h3>
              <p className="text-lbbSlate leading-relaxed text-sm">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
