import React from 'react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Privacy Policy</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p className="text-xs text-slate-500"><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-CA')}</p>
          
          <h3 className="text-lg font-bold text-slate-900 pt-2">1. Introduction</h3>
          <p>Welcome to Pinoy Appraiser ("we," "us," or "our"). We are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website, in compliance with regulations like GDPR and CCPA, as required by Google AdSense.</p>

          <h3 className="text-lg font-bold text-slate-900 pt-2">2. Data We Collect</h3>
          <p>We collect minimal data to operate our service:</p>
          <ul className="list-disc list-inside space-y-1 pl-4">
            <li><strong>Property Data:</strong> Information you enter into the valuation form (e.g., city, barangay, property size) is sent to the Google Gemini API for processing. We do not store this information on our servers.</li>
            <li><strong>Technical & Usage Data:</strong> We and our third-party partners may collect anonymous data such as your IP address, browser type, and interaction with our site to improve services and display ads.</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 pt-2">3. Third-Party Advertising & Cookies (Google AdSense)</h3>
          <p>This website uses cookies to enhance your browsing experience, analyze site traffic, and serve personalized advertisements via Google AdSense. Google is a third-party vendor that uses cookies to serve ads based on a user's prior visits to this website or other websites on the internet.</p>
          <ul className="list-disc list-inside space-y-1 pl-4">
            <li>Google's use of advertising cookies (such as the DoubleClick cookie) enables it and its partners to serve ads to you based on your visit to our site and/or other sites.</li>
            <li>You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Google Ads Settings</a>.</li>
            <li>Alternatively, you can opt out of other third-party vendors' use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">www.aboutads.info</a>.</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-900 pt-2">4. Your Data Protection Rights</h3>
          <p>Under regulations like GDPR and CCPA, you have rights over your data:</p>
          <ul className="list-disc list-inside space-y-1 pl-4">
            <li><strong>The right to access</strong> – You can request copies of your personal data.</li>
            <li><strong>The right to rectification</strong> – You can request that we correct any information you believe is inaccurate.</li>
            <li><strong>The right to erasure</strong> – You can request that we erase your personal data, under certain conditions.</li>
          </ul>
          <p>Since we do not store personal data from valuation forms, these rights primarily apply to data held by our third-party partners like Google. Please refer to their respective privacy policies to exercise these rights.</p>
          
          <h3 className="text-lg font-bold text-slate-900 pt-2">5. Data Security</h3>
          <p>We use secure protocols (HTTPS) for all data transmission. While we do not store your property details, we are committed to ensuring that our API providers (Google) employ robust security measures to protect data during processing.</p>
          
          <h3 className="text-lg font-bold text-slate-900 pt-2">6. Changes to This Policy</h3>
          <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.</p>

          <h3 className="text-lg font-bold text-slate-900 pt-2">7. Contact Us</h3>
          <p>If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:pinoyappraiser+info@gmail.com" className="text-blue-600 hover:underline font-medium">pinoyappraiser+info@gmail.com</a>.</p>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
};