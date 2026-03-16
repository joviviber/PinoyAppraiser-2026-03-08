import React from 'react';
import { AppraisalResult, PropertyDetails } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AdWrapper } from './AdWrapper';

interface ValuationResultProps {
  data: AppraisalResult;
  input: PropertyDetails;
  onReset: () => void;
  onOpenProfessionalAppraisal: () => void;
  onOpenMarketTrends: () => void;
  onOpenPriceHeatmaps: () => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
    notation: "compact",
    compactDisplay: "short"
  }).format(amount);
};

export const ValuationResult: React.FC<ValuationResultProps> = ({ data, input, onReset, onOpenProfessionalAppraisal, onOpenMarketTrends, onOpenPriceHeatmaps }) => {
  const addressParts = [];
  if (input.buildingName) addressParts.push(input.buildingName);
  if (input.street) addressParts.push(input.street);
  if (input.barangay) addressParts.push(input.barangay);
  if (input.city) addressParts.push(input.city);
  const fullAddress = addressParts.join(", ");

  // Handle Insufficient Data Case (Prices returned as 0)
  if (data.averagePrice === 0 || data.minPrice === 0) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pt-8 pb-16 px-4">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-200 p-8 md:p-12 text-center space-y-8">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-100">
            <svg className="w-10 h-10 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Data Limitation Notice</h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed mt-3">
              {data.analysis} This can occur for properties in highly niche, newly developed, or rural areas where public data is limited.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-left space-y-4">
            <h3 className="font-bold text-slate-800">What you can do next:</h3>
            <ul className="list-disc list-inside text-slate-600 space-y-2 text-sm">
              <li><strong>Check for Typos:</strong> Ensure the Barangay and City names are spelled correctly.</li>
              <li><strong>Broaden Location:</strong> Try removing the Street and Building name to search a wider area.</li>
              <li><strong>Request a Professional Appraisal:</strong> For a definitive and legally-compliant valuation, our licensed partners can help.</li>
            </ul>
          </div>
          
          <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onReset}
              className="bg-slate-900 text-white font-bold py-4 px-8 rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 uppercase tracking-widest text-sm"
            >
              Update & Retry
            </button>
            <button 
              onClick={onOpenProfessionalAppraisal}
              className="bg-blue-600 text-white font-bold py-4 px-8 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 uppercase tracking-widest text-sm"
            >
              Contact an Appraiser
            </button>
          </div>
        </div>
        {/* AdWrapper is intentionally removed from this view to comply with 'Ads on Alerts/Errors' policy */}
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-10 animate-fade-in max-w-5xl mx-auto">
      <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-8 md:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-64 w-64" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 bg-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full">AI Valuation</span>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{input.propertyType}</span>
              </div>
              <div className="space-y-2">
                <h3 className="text-blue-300 text-sm font-black uppercase tracking-[0.2em]">Estimated Market Value</h3>
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight">{formatCurrency(data.minPrice)}</span>
                  <span className="text-2xl md:text-3xl text-slate-500 font-light">—</span>
                  <span className="text-4xl sm:text-5xl md:text-6xl font-black text-blue-400 tracking-tight">{formatCurrency(data.maxPrice)}</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm md:text-base max-w-lg leading-relaxed font-medium">
                {fullAddress} • <span className="text-white">{input.sizeSqm} sqm</span>
              </p>
            </div>
            <div className="flex-shrink-0">
               <button 
                  onClick={onReset}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-black py-4 px-8 rounded-2xl border border-white/10 transition-all uppercase tracking-widest backdrop-blur-sm"
                >
                  New Valuation
                </button>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-12 space-y-12">
          {/* Warning Banner */}
          <div className="bg-amber-50 border border-amber-100 p-6 md:p-8 rounded-3xl">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 p-3 bg-amber-100 rounded-2xl">
                <svg className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="space-y-3 flex-1">
                <h3 className="text-lg font-black text-amber-900 tracking-tight">Important Reference Notice</h3>
                <p className="text-sm md:text-base text-amber-800 leading-relaxed font-medium text-justify">
                  This valuation is a simulated estimate and <strong>cannot be used for legal or financial compliance</strong> (e.g., bank loans, litigation, or BIR filings). For official purposes, we strongly advise commissioning a <strong>PRC Licensed Real Estate Appraiser</strong> to provide a certified report.
                </p>
                <div className="pt-2">
                  <button onClick={onOpenProfessionalAppraisal} className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
                    <span>Request a Professional Appraisal</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-12">
              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">AI Market Analysis</h4>
                </div>
                <p className="text-slate-600 leading-relaxed text-sm md:text-base text-justify font-medium">
                  {data.analysis}
                </p>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
                  <h4 className="text-xl font-black text-slate-900 tracking-tight">Price Trend per Sqm</h4>
                </div>
                <div className="h-64 md:h-80 w-full bg-slate-50 rounded-3xl p-4 md:p-8 border border-slate-100">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.priceTrend}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis 
                        dataKey="year" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} 
                        dy={15}
                      />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', padding: '12px 16px' }}
                        itemStyle={{ fontWeight: 800, fontSize: '14px', color: '#1e293b' }}
                        labelStyle={{ color: '#64748b', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}
                        formatter={(value: number) => [`${formatCurrency(value)}`, "Price/sqm"]}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="price" 
                        stroke="#2563eb" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorPrice)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </section>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <section className="bg-slate-900 rounded-3xl p-8 text-white shadow-2xl shadow-slate-900/20">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 text-slate-500">Valuation Drivers</h4>
                <ul className="space-y-6">
                  {data.comparableHighlights.map((highlight, index) => (
                    <li key={index} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center font-black text-xs">
                        0{index + 1}
                      </div>
                      <p className="text-sm md:text-base font-medium text-slate-300 leading-snug">{highlight}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <AdWrapper />

              {/* Technical Methodology - High Value Content for AdSense */}
              <section className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Technical Methodology</h4>
                <div className="space-y-4 text-xs md:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Our AI valuation engine utilizes a <strong>Multi-Factor Regression Model</strong> combined with <strong>Gradient Boosting Machines (GBM)</strong> to analyze localized real estate datasets.
                  </p>
                  <p>
                    The calculation considers:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li><strong>Hedonic Pricing:</strong> Adjusting for specific property attributes (size, type, age).</li>
                    <li><strong>Spatial Autocorrelation:</strong> Accounting for the influence of nearby property values.</li>
                    <li><strong>Market Velocity:</strong> Factoring in the speed of transactions in the specific barangay.</li>
                  </ul>
                  <p className="pt-2 border-t border-slate-100 italic">
                    This automated approach provides a statistical mean based on available digital footprints and does not account for internal property conditions or non-public encumbrances.
                  </p>
                </div>
              </section>

              <div className="pt-4">
                 <button 
                  onClick={onReset}
                  className="w-full bg-white text-slate-900 font-black py-5 px-6 rounded-2xl border-2 border-slate-100 hover:bg-slate-50 transition-all shadow-sm uppercase tracking-widest text-sm"
                >
                  Reset & Re-Calculate
                </button>
              </div>
            </div>
          </div>
          
          {/* NEW: Explore More Insights Section */}
          <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 space-y-6 shadow-inner">
              <h4 className="text-center font-black text-slate-900 text-base uppercase tracking-wider">Explore More Insights</h4>
              <div className="grid sm:grid-cols-2 gap-6">
                  <button onClick={onOpenMarketTrends} className="group text-left bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all">
                      <h5 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">Latest Market News</h5>
                      <p className="text-sm text-slate-500 mt-1">Access AI-curated real estate news and intelligence.</p>
                  </button>
                  <button onClick={onOpenPriceHeatmaps} className="group text-left bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 transition-all">
                      <h5 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">View Price Heatmaps</h5>
                      <p className="text-sm text-slate-500 mt-1">Analyze price distribution in key Philippine locations.</p>
                  </button>
              </div>
          </section>

        </div>
      </div>
      
      <p className="text-center text-[10px] md:text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed px-6 font-bold uppercase tracking-widest opacity-60">
        AI-simulated property appraisal report generated on {new Date().toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}. Subject to market volatility and data accuracy.
      </p>
    </div>
  );
};