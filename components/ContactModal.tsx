import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToAppraisal: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, onSwitchToAppraisal }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto p-8 animate-fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Contact Us</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="space-y-6 text-slate-600 leading-relaxed">
          <p>
            We welcome your questions, feedback, and inquiries. Please use the appropriate channel below to get in touch with our team.
          </p>

          <div className="space-y-4">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-900">General Inquiries & Feedback</h3>
              <p className="text-sm text-slate-500 mb-3">For questions about our tool, data privacy, or suggestions.</p>
              <a 
                href="mailto:pinoyappraiser+info@gmail.com" 
                className="font-bold text-blue-600 hover:underline"
              >
                pinoyappraiser+info@gmail.com
              </a>
            </div>
            
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-200">
              <h3 className="font-bold text-slate-900">Professional Services</h3>
              <p className="text-sm text-slate-500 mb-3">To request a formal, legally-binding appraisal report from a licensed professional.</p>
              <button 
                onClick={onSwitchToAppraisal}
                className="font-bold text-blue-600 hover:underline text-left"
              >
                Request a Professional Appraisal
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Business Information</h3>
            <p className="text-sm text-slate-600 mt-2">
              Pinoy Appraiser Digital Services<br/>
              Quezon City, Metro Manila, Philippines
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button 
            onClick={onClose}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-500/20"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};