import React, { useState, useEffect } from 'react';
import { HEATMAP_LOCATIONS, HeatmapData } from '../types';
import { getPriceHeatmap } from '../services/geminiService';

interface PriceHeatmapsModalProps {
  isOpen: boolean;
  onClose: () => void;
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

export const PriceHeatmapsModal: React.FC<PriceHeatmapsModalProps> = ({ isOpen, onClose }) => {
  const [selectedLocation, setSelectedLocation] = useState<string>(HEATMAP_LOCATIONS[0]);
  const [customLocations, setCustomLocations] = useState<string[]>([]);
  const [newLocationInput, setNewLocationInput] = useState("");
  const [data, setData] = useState<HeatmapData | null>(null);
  const [loading, setLoading] = useState(false);
  const [cache, setCache] = useState<Record<string, HeatmapData>>({});

  useEffect(() => {
    if (isOpen) {
      fetchData(selectedLocation);
    }
  }, [isOpen, selectedLocation]);

  const fetchData = async (location: string) => {
    if (cache[location]) {
      setData(cache[location]);
      return;
    }

    setLoading(true);
    setData(null);
    try {
      const result = await getPriceHeatmap(location);
      setCache(prev => ({ ...prev, [location]: result }));
      setData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocationInput.trim()) return;

    const formattedLocation = newLocationInput.trim();
    
    // Add to custom locations if it's not in the default list and not already added
    const isDefault = HEATMAP_LOCATIONS.some(loc => loc.toLowerCase() === formattedLocation.toLowerCase());
    const isCustom = customLocations.some(loc => loc.toLowerCase() === formattedLocation.toLowerCase());
    
    if (!isDefault && !isCustom) {
      setCustomLocations(prev => [...prev, formattedLocation]);
    }
    
    // Select the location (case-insensitive match for defaults)
    const matchDefault = HEATMAP_LOCATIONS.find(loc => loc.toLowerCase() === formattedLocation.toLowerCase());
    const matchCustom = customLocations.find(loc => loc.toLowerCase() === formattedLocation.toLowerCase());
    
    setSelectedLocation(matchDefault || matchCustom || formattedLocation);
    setNewLocationInput("");
  };

  const getHeatmapColor = (level: string) => {
    switch (level) {
      case 'Luxury': return 'bg-red-500 text-white';
      case 'High-End': return 'bg-orange-400 text-white';
      case 'Mid-End': return 'bg-yellow-300 text-slate-900';
      case 'Budget': return 'bg-green-400 text-white';
      default: return 'bg-slate-200';
    }
  };

  const allLocations = [...HEATMAP_LOCATIONS, ...customLocations];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white md:rounded-3xl shadow-2xl w-full h-full md:max-w-6xl md:h-[90vh] flex flex-col md:flex-row overflow-hidden animate-fade-in-up">
        
        {/* Sidebar */}
        <div className="w-full md:w-72 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-200 flex flex-col h-auto md:h-full">
          <div className="p-6 border-b border-slate-200 bg-white">
            <h2 className="font-black text-slate-900 uppercase tracking-widest text-sm">Target Areas</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-wider">Select prime location</p>
          </div>
          
          <div className="flex md:flex-1 overflow-x-auto md:overflow-y-auto p-2 md:p-4 gap-2 md:space-y-2 flex-row md:flex-col scrollbar-hide">
            {allLocations.map(loc => (
              <button
                key={loc}
                onClick={() => setSelectedLocation(loc)}
                className={`flex-shrink-0 md:flex-shrink-1 text-left px-5 py-3 rounded-xl text-xs font-black uppercase tracking-tight transition-all ${
                  selectedLocation === loc 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                    : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'
                }`}
              >
                {loc}
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-slate-200 bg-white">
            <form onSubmit={handleAddLocation} className="flex gap-2">
              <input 
                type="text" 
                value={newLocationInput}
                onChange={(e) => setNewLocationInput(e.target.value)}
                placeholder="Other City..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all text-slate-900 placeholder:text-slate-400"
              />
              <button 
                type="submit" 
                className="flex-shrink-0 bg-slate-900 text-white w-10 h-10 rounded-xl hover:bg-slate-800 flex items-center justify-center transition-colors shadow-lg shadow-slate-900/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center mt-2 opacity-60">Type & Search custom area</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-white">
          {/* Header */}
          <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-center z-10">
            <div>
              <h2 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">{selectedLocation}</h2>
              <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">AI-Powered Price Distribution Heatmap</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50/50">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center space-y-6">
                <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-slate-500 font-black text-xs uppercase tracking-widest animate-pulse">Scanning {selectedLocation} Market...</p>
              </div>
            ) : data ? (
              <div className="space-y-8 md:space-y-10">
                {/* Summary Card */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Context • {data.lastUpdated}</h4>
                  </div>
                  <p className="text-slate-700 leading-relaxed font-medium text-sm md:text-base text-justify">{data.summary}</p>
                  <p className="text-[11px] text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100 italic text-justify leading-relaxed">
                    <strong>Parameters Note:</strong> The pricing data presented herein is derived from an unweighted aggregation of heterogeneous online listings processed via artificial intelligence. This generalized dataset encompasses all property classifications—including but not limited to residential condominiums, vacant land, commercial improvements, agricultural, and leisure properties—without distinct segmentation or qualitative adjustment. Consequently, these figures represent broad market signals rather than specific valuation benchmarks and should not be relied upon for individual property appraisal or financial analysis.
                  </p>
                </div>

                {/* Heatmap Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                  {data.zones.map((zone, idx) => (
                    <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 flex flex-col group">
                      <div className={`h-2.5 ${getHeatmapColor(zone.priceLevel)} group-hover:h-3 transition-all`}></div>
                      <div className="p-6 flex-1 flex flex-col gap-6">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-black text-base md:text-lg text-slate-900 leading-tight tracking-tight uppercase">{zone.areaName}</h3>
                          <span className={`flex-shrink-0 text-[8px] md:text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                             zone.priceLevel === 'Luxury' ? 'bg-red-500 text-white' :
                             zone.priceLevel === 'High-End' ? 'bg-orange-500 text-white' :
                             zone.priceLevel === 'Mid-End' ? 'bg-yellow-400 text-slate-900' :
                             'bg-green-500 text-white'
                          }`}>
                            {zone.priceLevel}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter">
                            {formatCurrency(zone.avgPriceSqm)}
                            <span className="text-[10px] font-bold text-slate-400 ml-1 tracking-normal">/sqm</span>
                          </p>
                          <div className="flex items-center justify-between text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider pt-6 border-t border-slate-50 mt-4">
                            <span className="truncate max-w-[65%]">{zone.description}</span>
                            <span className={`flex items-center gap-1 ${zone.growthRate.includes('+') ? 'text-green-600' : 'text-slate-600'}`}>
                              {zone.growthRate}
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex flex-wrap gap-6 justify-center py-8 bg-white rounded-3xl border border-slate-100 shadow-inner">
                   {['Budget', 'Mid-End', 'High-End', 'Luxury'].map((level) => (
                      <div key={level} className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full shadow-sm ${
                          level === 'Luxury' ? 'bg-red-500' :
                          level === 'High-End' ? 'bg-orange-500' :
                          level === 'Mid-End' ? 'bg-yellow-400' :
                          'bg-green-500'
                        }`}></div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{level}</span>
                      </div>
                   ))}
                </div>

                {/* Disclaimer Block */}
                <div className="bg-slate-100 border-l-4 border-slate-400 p-5 rounded-r-xl shadow-sm">
                  <p className="text-[11px] text-slate-700 leading-relaxed text-left sm:text-justify italic">
                    <strong className="text-slate-900 uppercase tracking-tighter block mb-2 font-extrabold text-[12px]">Legal Notice & Methodology:</strong>
                    The valuation estimates provided by this platform are generated using Artificial Intelligence through an automated market data approach based on historical online information. These results are intended for general informational and reference purposes only and do not constitute a formal professional appraisal report. The AI model does not account for specific property variances, numerical errors, onsite physical inspections, the actual condition of improvements, or the currency of listings. No quantitative or qualitative adjustments have been applied by a professional, and the subject property has not been visually inspected by a PRC Licensed Real Estate Appraiser. PinoyAppraiser does not guarantee the accuracy, completeness, or reliability of any output. Users assume all risks and liabilities for any decisions made based on this data. For legally binding valuations, consultation with a PRC Licensed Real Estate Appraiser is mandatory.
                  </p>
                </div>

                <p className="text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest opacity-50 pb-8">
                   Reflects prime property listings and verified transaction data from automated market sources.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};