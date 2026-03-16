import React from 'react';

interface CookieConsentBannerProps {
  onAccept: () => void;
  onOpenPrivacy: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onAccept, onOpenPrivacy }) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-[110] p-4 animate-fade-in-up">
      <div className="max-w-4xl mx-auto bg-slate-900/95 backdrop-blur-sm text-white rounded-2xl p-6 shadow-2xl shadow-slate-900/30 border border-slate-700">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="font-bold text-lg text-white">We Value Your Privacy</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking 'Accept', you consent to our use of cookies as described in our policy.
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={onOpenPrivacy}
              className="w-full md:w-auto px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-transparent text-white border border-slate-600 hover:bg-slate-800 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onAccept}
              className="w-full md:w-auto px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};