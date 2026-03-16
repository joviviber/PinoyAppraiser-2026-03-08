import React from 'react';

// This component provides a compliant container for ads.
// Ideally, for manual placement, you would replace the inner div with your <ins> tag code from AdSense.
// For Auto Ads, this container provides structure and labels to comply with "Distinguishable from content" policies.

export const AdWrapper: React.FC = () => {
  return (
    <div className="w-full max-w-[728px] mx-auto my-8 flex flex-col items-center justify-center animate-fade-in">
      <span className="ad-label">Advertisement</span>
      <div className="w-full bg-slate-50/50 border border-slate-100 rounded-lg overflow-hidden min-h-[250px] flex items-center justify-center">
        {/* 
           This space is reserved for ads. 
           If using Auto Ads, Google may choose to place an ad near here.
           If using Manual Units, paste your <ins> code here.
           
           NOTE: min-h-[250px] is added to prevent Cumulative Layout Shift (CLS) when ads load, 
           which is a requirement for passing Google's Core Web Vitals checks for AdSense.
        */}
      </div>
      <p className="text-[10px] text-slate-300 mt-1 uppercase tracking-wider">Sponsored</p>
    </div>
  );
};