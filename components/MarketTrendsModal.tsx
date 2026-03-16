import React, { useEffect, useState, useCallback } from 'react';
import { getMarketTrends } from '../services/geminiService';
import { MarketTrendsData } from '../types';

interface MarketTrendsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatDate = (dateString: string) => {
    try {
        const date = new Date(dateString);
        // Add a day to compensate for potential UTC vs local timezone shifts that could show the previous day.
        date.setDate(date.getDate() + 1); 
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    } catch (e) {
        return dateString; // Fallback to original string if format is unexpected
    }
};

export const MarketTrendsModal: React.FC<MarketTrendsModalProps> = ({ isOpen, onClose }) => {
  const [data, setData] = useState<MarketTrendsData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrends = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getMarketTrends();
      setData(result);
    } catch (err) {
      setError("Unable to load latest market trends. Please try again later.");
      setData(null); 
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchTrends();
    }
  }, [isOpen, fetchTrends]);

  if (!isOpen) return null;

  const handleForceRefresh = () => {
    fetchTrends();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white md:rounded-3xl shadow-2xl w-full h-full md:max-w-4xl md:max-h-[85vh] overflow-hidden flex flex-col animate-fade-in-up">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 md:p-8 border-b border-slate-100 bg-white sticky top-0 z-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
              Market News
            </h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
              AI-CURATED PROPERTY INTELLIGENCE • UPDATED HOURLY
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-3 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 md:p-10 bg-slate-50/50">
          {loading ? (
            <div className="flex items-center justify-center h-full flex-col p-8 text-center">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 rounded-full"></div>
                <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
              </div>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-wider">Fetching Latest News...</p>
              <p className="text-slate-400 text-xs mt-2">Checking top sources for real-time market updates.</p>
            </div>
          ) : error ? (
            <div className="text-center py-20 space-y-6">
              <div className="text-red-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="space-y-4">
                <p className="text-slate-900 font-black uppercase text-sm tracking-widest">{error}</p>
                <button 
                  onClick={handleForceRefresh} 
                  className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 text-xs uppercase tracking-widest"
                >
                  Reload Trends
                </button>
              </div>
            </div>
          ) : data ? (
            <div className="space-y-6 md:space-y-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 md:p-6 shadow-sm">
                <p className="text-xs md:text-sm text-slate-500 font-bold uppercase tracking-widest">
                  Intelligence Snapshot: <span className="text-blue-600 ml-1">{data.date}</span>
                </p>
                <button 
                  onClick={handleForceRefresh}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 font-bold text-[10px] uppercase tracking-widest py-2.5 px-5 rounded-lg border border-slate-200 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                  </svg>
                  Reload
                </button>
              </div>

              <div className="grid gap-6">
                {data.items.map((item, index) => (
                  <article key={index} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:scale-[1.01] transition-all group">
                    <div className="flex items-start gap-6">
                      <div className="hidden sm:flex flex-shrink-0 text-slate-100 font-black text-5xl group-hover:text-blue-50 transition-colors select-none">
                        0{index + 1}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="px-3 py-1 bg-slate-100 text-[10px] font-black text-slate-500 uppercase tracking-widest rounded-lg">
                            {item.source}
                          </span>
                           <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">
                            {formatDate(item.publishedDate)}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-black text-slate-900 leading-tight tracking-tight group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium text-justify">
                          {item.summary}
                        </p>
                        {item.url && item.url.startsWith('http') ? (
                          <a 
                            href={item.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 group/btn"
                          >
                            Explore full report
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="text-center pt-10 pb-6">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">
                  Data summarized by automated systems. Content accuracy subject to primary publishers.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};