import React from 'react';

export const RegionalGuides: React.FC = () => {
  const regions = [
    {
      name: "Metro Manila (NCR)",
      description: "The economic heart of the Philippines. Makati and BGC (Taguig) command the highest prices per square meter, driven by corporate headquarters and luxury residential demand. Quezon City offers more diverse options, from upscale villages to high-density condominiums.",
      stats: "Average Price: ₱150k - ₱450k/sqm"
    },
    {
      name: "Metro Cebu",
      description: "The main hub of the Visayas. Cebu City and Mandaue are seeing rapid growth in IT-BPM sectors. Lapu-Lapu City (Mactan Island) is a prime destination for resort-style residential developments and high-end vacation homes.",
      stats: "Average Price: ₱80k - ₱250k/sqm"
    },
    {
      name: "Metro Davao",
      description: "The primary gateway to Mindanao. Davao City is experiencing a construction boom, with significant investments in infrastructure and mixed-use developments. It remains one of the most stable markets in the country.",
      stats: "Average Price: ₱60k - ₱180k/sqm"
    },
    {
      name: "CALABARZON",
      description: "The industrial powerhouse south of Manila. Cavite, Laguna, and Batangas are popular for horizontal residential developments (subdivisions) due to improved connectivity via SLEX, CALAX, and MCX.",
      stats: "Average Price: ₱15k - ₱60k/sqm (Land)"
    }
  ];

  return (
    <section id="regional-guides" className="mt-20 border-t border-slate-200 pt-16 animate-fade-in">
      <div className="mb-10">
        <h2 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
          Regional <span className="text-blue-600">Market Guides</span>
        </h2>
        <p className="text-slate-600 mt-3 text-lg max-w-2xl">
          An overview of the real estate landscape across the Philippines' primary economic hubs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {regions.map((region, index) => (
          <div key={index} className="group relative p-8 bg-white rounded-3xl border border-slate-200 hover:border-blue-600/30 transition-all overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <svg className="w-24 h-24 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{region.name}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4 relative z-10">
              {region.description}
            </p>
            <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider rounded">
              {region.stats}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
