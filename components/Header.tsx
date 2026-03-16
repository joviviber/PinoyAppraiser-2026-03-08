import React from 'react';

interface HeaderProps {
  onOpenHowItWorks: () => void;
  onOpenMarketTrends: () => void;
  onOpenPriceHeatmaps: () => void;
  onOpenAbout: () => void;
  onOpenLegal: () => void;
  onOpenInsights: () => void;
  onOpenProfessionalAppraisal?: () => void;
  onHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenHowItWorks, 
  onOpenMarketTrends, 
  onOpenPriceHeatmaps,
  onOpenAbout,
  onOpenLegal,
  onOpenInsights,
  onOpenProfessionalAppraisal,
  onHome
}) => {
  const navBtnClass = "px-4 py-2 rounded-full text-slate-600 text-sm font-bold border border-transparent hover:border-blue-600 hover:text-blue-600 transition-all uppercase tracking-tight block text-center decoration-0";

  // Helper to handle navigation: Prevent default browser load but run the action
  const handleNav = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    action();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <a 
            href="/"
            className="flex items-center gap-2 md:gap-3 cursor-pointer group decoration-0" 
            onClick={(e) => handleNav(e, onHome)}
          >
            <div className="flex-shrink-0">
              <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-9 md:h-9">
                <path d="M25 4 L2 18 L6 18 L25 8 L44 18 L48 18 Z" fill="#1e40af" stroke="#f59e0b" strokeWidth="1.5" strokeLinejoin="round"/>
                <circle cx="25" cy="22" r="3" fill="#1e40af" stroke="#f59e0b" strokeWidth="1.5"/>
                <rect x="23.5" y="25" width="3" height="13" fill="#1e40af" stroke="#f59e0b" strokeWidth="1.5"/>
                <rect x="12" y="25" width="26" height="2.5" fill="#1e40af" stroke="#f59e0b" strokeWidth="1.5"/>
                <g fill="none" stroke="#f59e0b" strokeWidth="1.5">
                    <path d="M14 28 V 34" />
                    <path d="M36 28 V 34" />
                    <path d="M10 35 A 4 4 0 0 0 18 35" strokeLinecap="round" />
                    <path d="M32 35 A 4 4 0 0 0 40 35" strokeLinecap="round" />
                </g>
              </svg>
            </div>
            
            <div className="flex flex-col leading-none">
              <h1 className="text-base md:text-lg font-black tracking-tight">
                <span className="text-blue-600 uppercase">PINOY</span><span className="text-red-500">Appraiser</span>
              </h1>
              <span className="text-[8px] md:text-[9px] font-bold text-slate-400 tracking-[0.2em] uppercase">REAL ESTATE APPRAISER</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            <a href="?modal=how-it-works" onClick={(e) => handleNav(e, onOpenHowItWorks)} className={navBtnClass}>How it works</a>
            <a href="?modal=market-trends" onClick={(e) => handleNav(e, onOpenMarketTrends)} className={navBtnClass}>Market News</a>
            <a href="?modal=heatmaps" onClick={(e) => handleNav(e, onOpenPriceHeatmaps)} className={navBtnClass}>Price Heatmaps</a>
            <a href="#insights" onClick={(e) => handleNav(e, onOpenInsights)} className={navBtnClass}>Valuation Insights</a>
            <a href="?modal=about" onClick={(e) => handleNav(e, onOpenAbout)} className={navBtnClass}>About Us</a>
            <a href="?modal=legal" onClick={(e) => handleNav(e, onOpenLegal)} className={navBtnClass}>Policy & Legal</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="?modal=appraisal"
              onClick={(e) => onOpenProfessionalAppraisal && handleNav(e, onOpenProfessionalAppraisal)}
              className="bg-slate-900 text-white px-4 py-2.5 md:px-6 md:py-3 rounded-xl text-[10px] md:text-xs font-black hover:bg-slate-800 transition-all shadow-md shadow-slate-900/10 uppercase tracking-widest flex items-center gap-2 decoration-0"
            >
              <span className="hidden sm:inline">Professional Appraisal</span>
              <span className="sm:hidden">Appraisal</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};