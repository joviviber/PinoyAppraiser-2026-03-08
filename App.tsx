import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AppraisalForm } from './components/AppraisalForm';
import { ValuationResult } from './components/ValuationResult';
import { PrivacyModal } from './components/PrivacyModal';
import { HowItWorksModal } from './components/HowItWorksModal';
import { MarketTrendsModal } from './components/MarketTrendsModal';
import { PriceHeatmapsModal } from './components/PriceHeatmapsModal';
import { AboutModal } from './components/AboutModal';
import { TermsModal } from './components/TermsModal';
import { DisclaimerModal } from './components/DisclaimerModal';
import { ProfessionalAppraisalModal } from './components/ProfessionalAppraisalModal';
import { ContactModal } from './components/ContactModal';
import { AdWrapper } from './components/AdWrapper';
import { AppraisalResult, PropertyDetails } from './types';
import { CookieConsentBanner } from './components/CookieConsentBanner';

import { ValuationInsights } from './components/ValuationInsights';
import { RegionalGuides } from './components/RegionalGuides';
import { Glossary } from './components/Glossary';

function App() {
  const [result, setResult] = useState<AppraisalResult | null>(null);
  const [inputData, setInputData] = useState<PropertyDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isMarketTrendsOpen, setIsMarketTrendsOpen] = useState(false);
  const [isPriceHeatmapsOpen, setIsPriceHeatmapsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(false);
  const [isProfessionalAppraisalOpen, setIsProfessionalAppraisalOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);

  // Handle URL query parameters and Cookie Consent
  useEffect(() => {
    // Hide preloader after initial mount
    const preloader = document.querySelector('.preloader');
    if (preloader) {
      (preloader as HTMLElement).style.opacity = '0';
      setTimeout(() => {
        (preloader as HTMLElement).style.display = 'none';
      }, 500);
    }
    
    // Cookie Consent Check
    const consent = localStorage.getItem('cookie_consent_accepted');
    if (consent !== 'true') {
      setShowCookieBanner(true);
    }

    // Modal Routing
    const params = new URLSearchParams(window.location.search);
    const modal = params.get('modal');

    if (modal === 'how-it-works') setIsHowItWorksOpen(true);
    if (modal === 'market-trends') setIsMarketTrendsOpen(true);
    if (modal === 'heatmaps') setIsPriceHeatmapsOpen(true);
    if (modal === 'about') setIsAboutOpen(true);
    if (modal === 'privacy') setIsPrivacyOpen(true);
    if (modal === 'terms') setIsTermsOpen(true);
    if (modal === 'legal') setIsDisclaimerOpen(true);
    if (modal === 'appraisal') setIsProfessionalAppraisalOpen(true);
    if (modal === 'contact') setIsContactOpen(true);
  }, []);
  
  const handleSwitchToAppraisal = () => {
    setIsContactOpen(false);
    setIsProfessionalAppraisalOpen(true);
  };

  const handleAcceptCookies = () => {
    localStorage.setItem('cookie_consent_accepted', 'true');
    setShowCookieBanner(false);
  };

  const handleSuccess = (res: AppraisalResult, details: PropertyDetails) => {
    setResult(res);
    setInputData(details);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setResult(null);
    setInputData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToInsights = () => {
    setResult(null); // Ensure we are on the home page
    setTimeout(() => {
      const element = document.getElementById('insights');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const mobileNavBtnClass = "flex-shrink-0 px-4 py-1.5 bg-slate-50 rounded-full text-[11px] font-bold text-slate-700 border border-slate-200 hover:border-blue-600 hover:text-blue-600 whitespace-nowrap uppercase tracking-wide transition-all";

  // Helper for footer links to prevent default reload but keep href for SEO
  const handleLinkClick = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    action();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 overflow-x-hidden">
      <Header 
        onOpenHowItWorks={() => setIsHowItWorksOpen(true)} 
        onOpenMarketTrends={() => setIsMarketTrendsOpen(true)}
        onOpenPriceHeatmaps={() => setIsPriceHeatmapsOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenLegal={() => setIsDisclaimerOpen(true)}
        onOpenInsights={scrollToInsights}
        onOpenProfessionalAppraisal={() => setIsProfessionalAppraisalOpen(true)}
        onHome={handleReset}
      />

      <main className="flex-grow">
        {loading && (
          <div className="fixed inset-0 bg-white/90 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-6 text-center animate-fade-in">
            <div className="relative w-20 h-20 mb-8">
              <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 rounded-full"></div>
              <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Calculating Value...</h3>
            <p className="text-slate-500 mt-2 max-w-xs mx-auto">Analyzing localized market data and historical trends for your specific property.</p>
          </div>
        )}

        {/* Mobile Quick Navigation Strip */}
        <div className="lg:hidden w-full overflow-x-auto flex items-center gap-2 px-4 py-3 bg-white border-b border-slate-200 scrollbar-hide sticky top-16 z-40 shadow-sm">
          <button onClick={() => setIsHowItWorksOpen(true)} className={mobileNavBtnClass}>How it works</button>
          <button onClick={() => setIsMarketTrendsOpen(true)} className={mobileNavBtnClass}>Market News</button>
          <button onClick={() => setIsPriceHeatmapsOpen(true)} className={mobileNavBtnClass}>Price Heatmaps</button>
          <button onClick={() => setIsAboutOpen(true)} className={mobileNavBtnClass}>About Us</button>
          <button onClick={() => setIsDisclaimerOpen(true)} className={mobileNavBtnClass}>Policy & Legal</button>
        </div>

        {/* Main Content Area - Conditionally rendered to ensure no ads on loading screens */}
        {!loading && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
            {!result ? (
              <>
                <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
                <div className="space-y-6 md:space-y-10 animate-slide-in-left">
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-[10px] md:text-xs font-bold uppercase tracking-wide">
                      VERSION 2026-03.08.01
                    </div>
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-[10px] md:text-xs font-bold uppercase tracking-wide">
                      ALWAYS ask a PRC Licensed Real Estate Appraiser for an Appraisal Report
                    </div>
                  </div>
                  
                  <div className="space-y-4 md:space-y-6">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
                      Know the <span className="underline decoration-4 decoration-blue-600/30 underline-offset-4">approximate</span> value of your <span className="text-blue-600">Real Estate Property.</span>
                    </h1>
                    <p className="text-base md:text-xl text-slate-600 max-w-xl leading-relaxed">
                      Leveraging advanced AI models to provide instantaneous, localized property valuations in the Philippines. Credible data, simplified for you.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span className="text-sm font-medium text-slate-700">Instant AI Estimates</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span className="text-sm font-medium text-slate-700">Market Data Insights</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span className="text-sm font-medium text-slate-700">Based on General Appraisal Model</span>
                    </div>
                  </div>

                  <div className="hidden lg:block">
                     <AdWrapper />
                  </div>

                  {/* SEO Content Section: ESSENTIAL FOR ADSENSE */}
                  <div className="prose prose-slate prose-sm text-slate-500 text-justify leading-relaxed mt-4 block">
                    <h3 className="text-slate-900 font-bold mb-2 uppercase tracking-wide text-xs">Why use AI for Property Valuation?</h3>
                    <p className="mb-4">
                      The Philippine real estate market is dynamic and often opaque. PinoyAppraiser AI democratizes access to property value data by aggregating millions of data points from online listings, land peculiarities, and historical price indices. Our machine learning algorithms adjust for location specificities down to the barangay level.
                    </p>
                    <p>
                      Whether you are a buyer looking for fair market value or a seller pricing a condominium unit in Makati, BGC, Cebu, Davao or even Palawan or Siargao beachfronts, our tool provides a data-driven starting point. Note that while AI offers speed and convenience, it complements—but does not replace—the statutory requirement of a physical inspection by a duly PRC Licensed Real Estate Appraiser professional for judicial processes, bank financing or taxation.
                    </p>
                  </div>
                </div>

                <div className="w-full max-w-lg mx-auto lg:ml-auto sticky top-24">
                  <AppraisalForm onSuccess={handleSuccess} setLoading={setLoading} />
                </div>

                <div className="lg:hidden mt-8">
                   <AdWrapper />
                </div>
              </div>
              <ValuationInsights />
              <RegionalGuides />
              <Glossary />
              
              {/* Contact Section - High Value for AdSense */}
              <section id="contact" className="mt-20 border-t border-slate-200 pt-16 animate-fade-in mb-16">
                <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
                  <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase mb-6">
                        Get in <span className="text-blue-400">Touch</span>
                      </h2>
                      <p className="text-slate-400 text-lg leading-relaxed mb-8">
                        Have questions about our AI models or need a professional appraisal referral? Our team of real estate enthusiasts and technical experts is here to help.
                      </p>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                          </div>
                          <span className="font-bold">support@pinoyappraiser.com</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                          </div>
                          <span className="font-bold">Metro Manila, Philippines</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md rounded-3xl p-8 border border-white/10">
                      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Full Name" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 transition-all" />
                        <input type="email" placeholder="Email Address" className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 transition-all" />
                        <textarea placeholder="Your Message" rows={4} className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-400 transition-all resize-none"></textarea>
                        <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all uppercase tracking-widest text-sm">Send Message</button>
                      </form>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
                </div>
              </section>
              </>
            ) : (
              <ValuationResult 
                data={result} 
                input={inputData!} 
                onReset={handleReset} 
                onOpenProfessionalAppraisal={() => setIsProfessionalAppraisalOpen(true)}
                onOpenMarketTrends={() => setIsMarketTrendsOpen(true)}
                onOpenPriceHeatmaps={() => setIsPriceHeatmapsOpen(true)}
              />
            )}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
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
                <h3 className="text-lg font-black tracking-tight">
                  <span className="text-blue-400 uppercase">PINOY</span><span className="text-red-500">Appraiser</span>
                </h3>
                <span className="text-[8px] font-bold text-slate-400 tracking-[0.2em] uppercase">REAL ESTATE APPRAISER</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-slate-400">
              The premier Philippine Real Estate Appraisal platform. We bridge the gap between AI innovation and professional expertise to help you make informed property decisions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://www.youtube.com/PinoyBroker?sub_confirmation=1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-full transition-all hover:shadow-lg hover:shadow-red-600/20"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.254.418-4.814a2.503 2.503 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd" /></svg>
                Subscribe on YouTube
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:col-span-2 gap-8">
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="?modal=how-it-works" onClick={(e) => handleLinkClick(e, () => setIsHowItWorksOpen(true))} className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="?modal=market-trends" onClick={(e) => handleLinkClick(e, () => setIsMarketTrendsOpen(true))} className="hover:text-white transition-colors">Market News</a></li>
                <li><a href="#insights" onClick={(e) => handleLinkClick(e, scrollToInsights)} className="hover:text-white transition-colors">Valuation Insights</a></li>
                <li><a href="#regional-guides" onClick={(e) => handleLinkClick(e, () => {
                  setResult(null);
                  setTimeout(() => document.getElementById('regional-guides')?.scrollIntoView({ behavior: 'smooth' }), 100);
                })} className="hover:text-white transition-colors">Market Guides</a></li>
                <li><a href="#glossary" onClick={(e) => handleLinkClick(e, () => {
                  setResult(null);
                  setTimeout(() => document.getElementById('glossary')?.scrollIntoView({ behavior: 'smooth' }), 100);
                })} className="hover:text-white transition-colors">Real Estate Glossary</a></li>
                <li><a href="?modal=heatmaps" onClick={(e) => handleLinkClick(e, () => setIsPriceHeatmapsOpen(true))} className="hover:text-white transition-colors">Price Heatmaps</a></li>
                <li><a href="?modal=about" onClick={(e) => handleLinkClick(e, () => setIsAboutOpen(true))} className="hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Policy & Legal</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="?modal=privacy" onClick={(e) => handleLinkClick(e, () => setIsPrivacyOpen(true))} className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="?modal=terms" onClick={(e) => handleLinkClick(e, () => setIsTermsOpen(true))} className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="?modal=legal" onClick={(e) => handleLinkClick(e, () => setIsDisclaimerOpen(true))} className="hover:text-white transition-colors">Legal Disclaimer</a></li>
                <li><a href="?modal=contact" onClick={(e) => handleLinkClick(e, () => setIsContactOpen(true))} className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs text-slate-500 uppercase tracking-widest font-bold">
          <p>© {new Date().getFullYear()} PINOY APPRAISER. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4">
            <span>Built with AI</span>
            <span>•</span>
            <span>Real Estate Appraiser Monitored</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <HowItWorksModal isOpen={isHowItWorksOpen} onClose={() => setIsHowItWorksOpen(false)} />
      <MarketTrendsModal isOpen={isMarketTrendsOpen} onClose={() => setIsMarketTrendsOpen(false)} />
      <PriceHeatmapsModal isOpen={isPriceHeatmapsOpen} onClose={() => setIsPriceHeatmapsOpen(false)} />
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <DisclaimerModal isOpen={isDisclaimerOpen} onClose={() => setIsDisclaimerOpen(false)} />
      <ProfessionalAppraisalModal isOpen={isProfessionalAppraisalOpen} onClose={() => setIsProfessionalAppraisalOpen(false)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} onSwitchToAppraisal={handleSwitchToAppraisal} />
      
      {showCookieBanner && (
        <CookieConsentBanner 
          onAccept={handleAcceptCookies} 
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      )}
    </div>
  );
}

export default App;